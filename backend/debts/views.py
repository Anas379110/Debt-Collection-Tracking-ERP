import csv
from datetime import timedelta

from django.http import HttpResponse
from django.utils import timezone
from rest_framework import filters, status, viewsets
from rest_framework.decorators import action, api_view
from rest_framework.response import Response

from .models import Agent, Alert, Customer, Debt, Installment, Payment, PaymentPlan
from .serializers import (
    AgentSerializer, AlertSerializer, CustomerSerializer, DebtListSerializer,
    DebtSerializer, InstallmentSerializer, PaymentPlanSerializer, PaymentSerializer,
)
from .services import aging_report, create_plan, refresh_overdues


class AgentViewSet(viewsets.ModelViewSet):
    queryset = Agent.objects.all()
    serializer_class = AgentSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ["name", "phone"]


class CustomerViewSet(viewsets.ModelViewSet):
    queryset = Customer.objects.select_related("agent").prefetch_related("debts__payments")
    serializer_class = CustomerSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ["name", "phone", "email"]


class DebtViewSet(viewsets.ModelViewSet):
    queryset = Debt.objects.select_related("customer").prefetch_related("payments", "plans__installments")
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ["reference", "customer__name", "notes"]
    ordering_fields = ["due_date", "issue_date", "principal"]

    def get_serializer_class(self):
        return DebtListSerializer if self.action == "list" else DebtSerializer

    @action(detail=True, methods=["post"])
    def plan(self, request, pk=None):
        debt = self.get_object()
        try:
            count = int(request.data.get("installments_count", 0))
        except (TypeError, ValueError):
            count = 0
        if count < 1 or count > 60:
            return Response({"detail": "installments_count must be 1..60"}, status=status.HTTP_400_BAD_REQUEST)
        if debt.outstanding <= 0:
            return Response({"detail": "Debt has no outstanding amount"}, status=status.HTTP_400_BAD_REQUEST)
        start = request.data.get("start_date") or str(timezone.localdate())
        plan = create_plan(debt, start, count, request.data.get("notes", ""))
        return Response(PaymentPlanSerializer(plan).data, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=["post"])
    def write_off(self, request, pk=None):
        debt = self.get_object()
        debt.status = Debt.Status.WRITTEN_OFF
        debt.save(update_fields=["status"])
        return Response(DebtSerializer(debt).data)


class PaymentPlanViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = PaymentPlan.objects.select_related("debt__customer").prefetch_related("installments")
    serializer_class = PaymentPlanSerializer


class InstallmentViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Installment.objects.select_related("plan__debt__customer")
    serializer_class = InstallmentSerializer
    filter_backends = [filters.OrderingFilter]
    ordering_fields = ["due_date", "seq"]


class PaymentViewSet(viewsets.ModelViewSet):
    queryset = Payment.objects.select_related("debt__customer", "installment")
    serializer_class = PaymentSerializer
    http_method_names = ["get", "post", "head", "options"]  # money records are never edited/deleted


class AlertViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Alert.objects.select_related("debt__customer")
    serializer_class = AlertSerializer
    filter_backends = [filters.OrderingFilter]
    ordering_fields = ["created_at", "due_date"]

    @action(detail=True, methods=["post"])
    def dismiss(self, request, pk=None):
        alert = self.get_object()
        alert.status = Alert.Status.DISMISSED
        alert.save(update_fields=["status"])
        return Response(AlertSerializer(alert).data)

    @action(detail=False, methods=["post"])
    def generate(self, request):
        return Response(refresh_overdues())


@api_view(["GET"])
def dashboard(_request):
    today = timezone.localdate()
    refresh_overdues(today)
    debts = Debt.objects.exclude(status__in=[Debt.Status.SETTLED, Debt.Status.WRITTEN_OFF]).prefetch_related("payments")
    outstanding = sum(d.outstanding for d in debts)
    overdue = [d for d in debts if d.due_date < today]
    month_start = today.replace(day=1)
    from django.db.models import Sum
    collected = Payment.objects.filter(paid_on__gte=month_start).aggregate(t=Sum("amount"))["t"] or 0
    week = today + timedelta(days=7)
    return Response({
        "customers": Customer.objects.count(),
        "agents": Agent.objects.count(),
        "open_debts": len(debts),
        "outstanding_total": str(outstanding),
        "overdue_debts": len(overdue),
        "outstanding_overdue": str(sum(d.outstanding for d in overdue)),
        "due_this_week": Installment.objects.filter(status=Installment.Status.PENDING, due_date__lte=week).count(),
        "collected_this_month": str(collected),
        "open_alerts": Alert.objects.filter(status=Alert.Status.OPEN).count(),
        "active_plans": PaymentPlan.objects.filter(status=PaymentPlan.Status.ACTIVE).count(),
        "broken_plans": PaymentPlan.objects.filter(status=PaymentPlan.Status.BROKEN).count(),
    })


@api_view(["GET"])
def aging(_request):
    return Response(aging_report())


@api_view(["GET"])
def aging_csv(_request):
    rows = aging_report()
    resp = HttpResponse(content_type="text/csv")
    resp["Content-Disposition"] = 'attachment; filename="debt-aging.csv"'
    w = csv.writer(resp)
    w.writerow(["customer", "agent", "0-30", "31-60", "61-90", "90+", "total"])
    for r in rows:
        w.writerow([r["customer"], r["agent"], r["0-30"], r["31-60"], r["61-90"], r["90+"], r["total"]])
    return resp

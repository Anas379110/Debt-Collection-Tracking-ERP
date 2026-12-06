from rest_framework import serializers

from .models import Agent, Alert, Customer, Debt, Installment, Payment, PaymentPlan


class AgentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Agent
        fields = ["id", "name", "phone", "is_active"]


class CustomerSerializer(serializers.ModelSerializer):
    agent_name = serializers.CharField(source="agent.name", read_only=True, default=None)
    open_debt = serializers.SerializerMethodField()

    class Meta:
        model = Customer
        fields = ["id", "name", "phone", "email", "address", "agent", "agent_name", "open_debt"]

    def get_open_debt(self, obj):
        return str(sum(d.outstanding for d in obj.debts.all()))


class InstallmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Installment
        fields = ["id", "plan", "seq", "due_date", "amount", "status", "paid_at"]
        read_only_fields = ["status", "paid_at"]


class PaymentPlanSerializer(serializers.ModelSerializer):
    installments = InstallmentSerializer(many=True, read_only=True)

    class Meta:
        model = PaymentPlan
        fields = ["id", "debt", "start_date", "installments_count", "status", "notes", "installments"]
        read_only_fields = ["status"]


class PaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = ["id", "debt", "installment", "amount", "paid_on", "method", "notes"]


class DebtSerializer(serializers.ModelSerializer):
    customer_name = serializers.CharField(source="customer.name", read_only=True)
    paid = serializers.SerializerMethodField()
    outstanding = serializers.SerializerMethodField()
    days_overdue = serializers.SerializerMethodField()
    payments = PaymentSerializer(many=True, read_only=True)
    plans = PaymentPlanSerializer(many=True, read_only=True)

    class Meta:
        model = Debt
        fields = [
            "id", "reference", "customer", "customer_name", "principal", "issue_date",
            "due_date", "status", "notes", "paid", "outstanding", "days_overdue",
            "payments", "plans",
        ]
        read_only_fields = ["reference", "status"]

    def get_paid(self, obj):
        return str(obj.paid)

    def get_outstanding(self, obj):
        return str(obj.outstanding)

    def get_days_overdue(self, obj):
        return obj.days_overdue


class DebtListSerializer(serializers.ModelSerializer):
    customer_name = serializers.CharField(source="customer.name", read_only=True)
    paid = serializers.SerializerMethodField()
    outstanding = serializers.SerializerMethodField()
    days_overdue = serializers.SerializerMethodField()

    class Meta:
        model = Debt
        fields = [
            "id", "reference", "customer", "customer_name", "principal", "issue_date",
            "due_date", "status", "paid", "outstanding", "days_overdue",
        ]

    def get_paid(self, obj):
        return str(obj.paid)

    def get_outstanding(self, obj):
        return str(obj.outstanding)

    def get_days_overdue(self, obj):
        return obj.days_overdue


class AlertSerializer(serializers.ModelSerializer):
    debt_reference = serializers.CharField(source="debt.reference", read_only=True, default=None)

    class Meta:
        model = Alert
        fields = ["id", "kind", "status", "debt", "debt_reference", "installment", "message", "due_date", "created_at"]
        read_only_fields = ["kind", "debt", "installment", "message", "due_date", "created_at"]

from datetime import date, timedelta
from decimal import Decimal

from django.contrib.auth import get_user_model
from django.test import TestCase
from django.utils import timezone
from rest_framework.test import APIClient

from .models import Agent, Alert, Customer, Debt, Installment, Payment, PaymentPlan
from .services import aging_report, create_plan, refresh_overdues

TODAY = date(2026, 12, 6)


class Base(TestCase):
    def setUp(self):
        self.user = get_user_model().objects.create_superuser("admin", password="pass12345")
        self.api = APIClient()
        self.api.force_authenticate(self.user)
        self.agent = Agent.objects.create(name="Sara", phone="0555")
        self.cust = Customer.objects.create(name="Acme Market", phone="011", agent=self.agent)
        self.debt = Debt.objects.create(
            customer=self.cust, principal=Decimal("1000.00"),
            issue_date=TODAY - timedelta(days=40), due_date=TODAY - timedelta(days=10),
        )


class DebtModelTests(Base):
    def test_reference_auto_assigned(self):
        self.assertEqual(self.debt.reference, "DBT-00001")

    def test_outstanding_and_paid(self):
        Payment.objects.create(debt=self.debt, amount=Decimal("400"), paid_on=TODAY)
        self.debt.refresh_from_db()
        self.assertEqual(self.debt.paid, Decimal("400"))
        self.assertEqual(self.debt.outstanding, Decimal("600.00"))
        self.assertEqual(self.debt.status, Debt.Status.PARTIAL)

    def test_full_payment_settles(self):
        Payment.objects.create(debt=self.debt, amount=Decimal("1000"), paid_on=TODAY)
        self.debt.refresh_from_db()
        self.assertEqual(self.debt.status, Debt.Status.SETTLED)
        self.assertEqual(self.debt.outstanding, Decimal("0"))

    def test_days_overdue(self):
        self.assertEqual(self.debt.days_overdue, 10)

    def test_written_off_has_zero_outstanding(self):
        self.debt.status = Debt.Status.WRITTEN_OFF
        self.debt.save()
        self.assertEqual(self.debt.outstanding, Decimal("0"))


class PlanTests(Base):
    def test_create_plan_splits_outstanding_evenly_with_remainder_last(self):
        plan = create_plan(self.debt, TODAY, 3)
        amounts = list(plan.installments.values_list("amount", flat=True))
        self.assertEqual(sum(amounts), Decimal("1000.00"))
        self.assertEqual(amounts[0], Decimal("333.33"))
        self.assertEqual(amounts[-1], Decimal("333.34"))
        self.assertEqual([i.seq for i in plan.installments.all()], [1, 2, 3])

    def test_plan_monthly_schedule(self):
        plan = create_plan(self.debt, date(2026, 12, 15), 3)
        dues = list(plan.installments.values_list("due_date", flat=True))
        self.assertEqual(dues, [date(2026, 12, 15), date(2027, 1, 15), date(2027, 2, 15)])

    def test_payment_marks_installment_paid_and_plan_completed(self):
        plan = create_plan(self.debt, TODAY, 1)
        inst = plan.installments.get()
        Payment.objects.create(debt=self.debt, installment=inst, amount=inst.amount, paid_on=TODAY)
        inst.refresh_from_db(); plan.refresh_from_db()
        self.assertEqual(inst.status, Installment.Status.PAID)
        self.assertEqual(plan.status, PaymentPlan.Status.COMPLETED)

    def test_plan_broken_when_installment_overdue(self):
        plan = create_plan(self.debt, TODAY - timedelta(days=5), 1)
        refresh_overdues(TODAY)
        plan.refresh_from_db()
        self.assertEqual(plan.status, PaymentPlan.Status.BROKEN)


class AlertTests(Base):
    def test_overdue_debt_alert_idempotent(self):
        refresh_overdues(TODAY)
        refresh_overdues(TODAY)
        self.assertEqual(Alert.objects.filter(kind=Alert.Kind.OVERDUE, debt=self.debt).count(), 1)

    def test_due_soon_alert(self):
        create_plan(self.debt, TODAY + timedelta(days=3), 1)
        refresh_overdues(TODAY)
        self.assertTrue(Alert.objects.filter(kind=Alert.Kind.DUE_SOON).exists())

    def test_broken_plan_alert(self):
        create_plan(self.debt, TODAY - timedelta(days=5), 1)
        refresh_overdues(TODAY)
        self.assertTrue(Alert.objects.filter(kind=Alert.Kind.BROKEN_PLAN, debt=self.debt).exists())


class AgingTests(Base):
    def test_buckets(self):
        Debt.objects.create(customer=self.cust, principal=Decimal("500"), issue_date=TODAY - timedelta(days=100), due_date=TODAY - timedelta(days=70))
        rows = aging_report(TODAY)
        row = [r for r in rows if r["customer"] == "Acme Market"][0]
        self.assertEqual(row["0-30"], "1000.00")   # 10 days overdue
        self.assertEqual(row["61-90"], "500.00")   # 70 days overdue
        self.assertEqual(row["total"], "1500.00")

    def test_current_debt_in_first_bucket(self):
        Debt.objects.create(customer=self.cust, principal=Decimal("200"), issue_date=TODAY, due_date=TODAY + timedelta(days=20))
        rows = aging_report(TODAY)
        row = [r for r in rows if r["customer"] == "Acme Market"][0]
        self.assertEqual(row["0-30"], "1200.00")


class ApiTests(Base):
    def test_auth_required(self):
        anon = APIClient()
        self.assertEqual(anon.get("/api/v1/debts/").status_code, 401)

    def test_debt_crud_and_plan_endpoint(self):
        r = self.api.post("/api/v1/debts/", {
            "customer": self.cust.id, "principal": "300.00",
            "issue_date": str(TODAY), "due_date": str(TODAY + timedelta(days=30)),
        }, format="json")
        self.assertEqual(r.status_code, 201, r.content)
        debt_id = r.json()["id"]
        self.assertTrue(r.json()["reference"].startswith("DBT-"))
        r = self.api.post(f"/api/v1/debts/{debt_id}/plan/", {"installments_count": 2}, format="json")
        self.assertEqual(r.status_code, 201, r.content)
        self.assertEqual(len(r.json()["installments"]), 2)

    def test_plan_endpoint_validates(self):
        r = self.api.post(f"/api/v1/debts/{self.debt.id}/plan/", {"installments_count": 0}, format="json")
        self.assertEqual(r.status_code, 400)

    def test_payment_via_api_updates_status(self):
        r = self.api.post("/api/v1/payments/", {
            "debt": self.debt.id, "amount": "1000.00", "paid_on": str(TODAY), "method": "cash",
        }, format="json")
        self.assertEqual(r.status_code, 201, r.content)
        self.debt.refresh_from_db()
        self.assertEqual(self.debt.status, Debt.Status.SETTLED)

    def test_payments_not_editable(self):
        p = Payment.objects.create(debt=self.debt, amount=Decimal("10"), paid_on=TODAY)
        self.assertEqual(self.api.patch(f"/api/v1/payments/{p.id}/", {"amount": "20"}, format="json").status_code, 405)
        self.assertEqual(self.api.delete(f"/api/v1/payments/{p.id}/").status_code, 405)

    def test_alert_dismiss(self):
        refresh_overdues(TODAY)
        alert = Alert.objects.first()
        r = self.api.post(f"/api/v1/alerts/{alert.id}/dismiss/")
        self.assertEqual(r.status_code, 200)
        alert.refresh_from_db()
        self.assertEqual(alert.status, Alert.Status.DISMISSED)

    def test_dashboard_and_aging_endpoints(self):
        r = self.api.get("/api/v1/dashboard/")
        self.assertEqual(r.status_code, 200)
        self.assertIn("outstanding_total", r.json())
        r = self.api.get("/api/v1/reports/aging/")
        self.assertEqual(r.status_code, 200)
        r = self.api.get("/api/v1/reports/aging.csv")
        self.assertEqual(r.status_code, 200)
        self.assertIn("text/csv", r["Content-Type"])

    def test_health(self):
        self.assertEqual(APIClient().get("/api/v1/health/").status_code, 200)

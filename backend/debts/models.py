from decimal import Decimal

from django.db import models
from django.db.models import Sum
from django.utils import timezone


class Agent(models.Model):
    """Collection agent responsible for customers and their debts."""

    name = models.CharField(max_length=200)
    phone = models.CharField(max_length=40, blank=True)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["name"]

    def __str__(self):
        return self.name


class Customer(models.Model):
    name = models.CharField(max_length=200)
    phone = models.CharField(max_length=40, blank=True)
    email = models.EmailField(blank=True)
    address = models.CharField(max_length=300, blank=True)
    agent = models.ForeignKey(Agent, null=True, blank=True, related_name="customers", on_delete=models.SET_NULL)

    class Meta:
        ordering = ["name"]

    def __str__(self):
        return self.name


class Debt(models.Model):
    """A single receivable owed by a customer."""

    class Status(models.TextChoices):
        OPEN = "open", "Open"
        PARTIAL = "partial", "Partially paid"
        SETTLED = "settled", "Settled"
        WRITTEN_OFF = "written_off", "Written off"

    reference = models.CharField(max_length=20, unique=True, editable=False)
    customer = models.ForeignKey(Customer, related_name="debts", on_delete=models.PROTECT)
    principal = models.DecimalField(max_digits=12, decimal_places=2)
    issue_date = models.DateField()
    due_date = models.DateField()
    status = models.CharField(max_length=12, choices=Status.choices, default=Status.OPEN)
    notes = models.CharField(max_length=300, blank=True)

    class Meta:
        ordering = ["-issue_date", "-id"]

    def save(self, *args, **kwargs):
        if not self.reference:
            last = Debt.objects.order_by("-id").first()
            seq = (last.id + 1) if last else 1
            self.reference = f"DBT-{seq:05d}"
        super().save(*args, **kwargs)

    @property
    def paid(self) -> Decimal:
        return self.payments.aggregate(t=Sum("amount"))["t"] or Decimal("0")

    @property
    def outstanding(self) -> Decimal:
        if self.status == Debt.Status.WRITTEN_OFF:
            return Decimal("0")
        return max(self.principal - self.paid, Decimal("0"))

    @property
    def days_overdue(self) -> int:
        if self.status in (Debt.Status.SETTLED, Debt.Status.WRITTEN_OFF):
            return 0
        return max((timezone.localdate() - self.due_date).days, 0)

    def refresh_status(self):
        if self.status == Debt.Status.WRITTEN_OFF:
            return
        outstanding = self.outstanding
        new = Debt.Status.SETTLED if outstanding <= 0 else (Debt.Status.PARTIAL if self.paid > 0 else Debt.Status.OPEN)
        if new != self.status:
            self.status = new
            self.save(update_fields=["status"])

    def __str__(self):
        return f"{self.reference} {self.customer.name}"


class PaymentPlan(models.Model):
    """A staged recovery schedule for a debt."""

    class Status(models.TextChoices):
        ACTIVE = "active", "Active"
        COMPLETED = "completed", "Completed"
        BROKEN = "broken", "Broken"

    debt = models.ForeignKey(Debt, related_name="plans", on_delete=models.CASCADE)
    start_date = models.DateField()
    installments_count = models.PositiveIntegerField()
    status = models.CharField(max_length=10, choices=Status.choices, default=Status.ACTIVE)
    notes = models.CharField(max_length=300, blank=True)

    class Meta:
        ordering = ["-id"]

    def refresh_status(self):
        inst = list(self.installments.all())
        if inst and all(i.status == Installment.Status.PAID for i in inst):
            new = PaymentPlan.Status.COMPLETED
        elif any(i.status == Installment.Status.OVERDUE for i in inst):
            new = PaymentPlan.Status.BROKEN
        else:
            new = PaymentPlan.Status.ACTIVE
        if new != self.status:
            self.status = new
            self.save(update_fields=["status"])

    def __str__(self):
        return f"Plan #{self.id} for {self.debt.reference}"


class Installment(models.Model):
    class Status(models.TextChoices):
        PENDING = "pending", "Pending"
        PAID = "paid", "Paid"
        OVERDUE = "overdue", "Overdue"

    plan = models.ForeignKey(PaymentPlan, related_name="installments", on_delete=models.CASCADE)
    seq = models.PositiveIntegerField()
    due_date = models.DateField()
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    status = models.CharField(max_length=10, choices=Status.choices, default=Status.PENDING)
    paid_at = models.DateField(null=True, blank=True)

    class Meta:
        ordering = ["plan", "seq"]
        unique_together = ("plan", "seq")

    def refresh_status(self):
        if self.status == Installment.Status.PAID:
            return
        new = Installment.Status.OVERDUE if self.due_date < timezone.localdate() else Installment.Status.PENDING
        if new != self.status:
            self.status = new
            self.save(update_fields=["status"])

    def __str__(self):
        return f"{self.plan} #{self.seq}"


class Payment(models.Model):
    """Money actually received against a debt, optionally tied to an installment."""

    class Method(models.TextChoices):
        CASH = "cash", "Cash"
        TRANSFER = "transfer", "Bank transfer"
        CARD = "card", "Card"
        OTHER = "other", "Other"

    debt = models.ForeignKey(Debt, related_name="payments", on_delete=models.PROTECT)
    installment = models.ForeignKey(Installment, null=True, blank=True, related_name="payments", on_delete=models.SET_NULL)
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    paid_on = models.DateField()
    method = models.CharField(max_length=10, choices=Method.choices, default=Method.CASH)
    notes = models.CharField(max_length=300, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-paid_on", "-id"]

    def save(self, *args, **kwargs):
        super().save(*args, **kwargs)
        if self.installment and self.installment.status != Installment.Status.PAID:
            self.installment.status = Installment.Status.PAID
            self.installment.paid_at = self.paid_on
            self.installment.save(update_fields=["status", "paid_at"])
            self.installment.plan.refresh_status()
        self.debt.refresh_status()

    def __str__(self):
        return f"{self.amount} on {self.debt.reference}"


class Alert(models.Model):
    """A collection alert: due soon, overdue, or a broken plan."""

    class Kind(models.TextChoices):
        DUE_SOON = "due_soon", "Installment due soon"
        OVERDUE = "overdue", "Debt or installment overdue"
        BROKEN_PLAN = "broken_plan", "Payment plan broken"

    class Status(models.TextChoices):
        OPEN = "open", "Open"
        DISMISSED = "dismissed", "Dismissed"

    kind = models.CharField(max_length=12, choices=Kind.choices)
    status = models.CharField(max_length=10, choices=Status.choices, default=Status.OPEN)
    debt = models.ForeignKey(Debt, null=True, blank=True, related_name="alerts", on_delete=models.CASCADE)
    installment = models.ForeignKey(Installment, null=True, blank=True, related_name="alerts", on_delete=models.CASCADE)
    message = models.CharField(max_length=300)
    due_date = models.DateField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at", "-id"]
        unique_together = ("kind", "debt", "installment", "due_date")

    def __str__(self):
        return f"{self.kind}: {self.message[:50]}"

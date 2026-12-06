"""Collection domain logic: plan creation, alert generation, aging report."""
from datetime import timedelta
from decimal import Decimal

from django.utils import timezone

from .models import Alert, Debt, Installment, PaymentPlan

DUE_SOON_DAYS = 7


def create_plan(debt: Debt, start_date, count: int, notes: str = "") -> PaymentPlan:
    """Split the debt's outstanding into `count` monthly installments."""
    if isinstance(start_date, str):
        start_date = __import__("datetime").date.fromisoformat(start_date)
    outstanding = debt.outstanding
    plan = PaymentPlan.objects.create(
        debt=debt, start_date=start_date, installments_count=count, notes=notes
    )
    per = (outstanding / count).quantize(Decimal("0.01"))
    running = Decimal("0")
    for seq in range(1, count + 1):
        amount = per if seq < count else outstanding - running
        running += amount
        # monthly steps without dateutil
        month = start_date.month - 1 + (seq - 1)
        year = start_date.year + month // 12
        month = month % 12 + 1
        day = min(start_date.day, 28)
        Installment.objects.create(plan=plan, seq=seq, due_date=start_date.replace(year=year, month=month, day=day), amount=amount)
    return plan


def refresh_overdues(today=None) -> dict:
    """Mark overdue installments/debts and (re)generate open alerts. Idempotent."""
    today = today or timezone.localdate()
    soon = today + timedelta(days=DUE_SOON_DAYS)
    stats = {"overdue_installments": 0, "alerts_created": 0}
    for inst in Installment.objects.select_related("plan__debt__customer").exclude(status=Installment.Status.PAID):
        before = inst.status
        inst.refresh_status()
        if inst.status != before:
            stats["overdue_installments"] += 1
        inst.plan.refresh_status()
        if inst.status == Installment.Status.OVERDUE:
            _, created = Alert.objects.get_or_create(
                kind=Alert.Kind.OVERDUE, installment=inst, debt=inst.plan.debt, due_date=inst.due_date,
                defaults={"message": f"Installment #{inst.seq} of {inst.plan.debt.reference} ({inst.plan.debt.customer.name}) is overdue since {inst.due_date}"},
            )
            stats["alerts_created"] += int(created)
        elif inst.due_date <= soon:
            _, created = Alert.objects.get_or_create(
                kind=Alert.Kind.DUE_SOON, installment=inst, debt=inst.plan.debt, due_date=inst.due_date,
                defaults={"message": f"Installment #{inst.seq} of {inst.plan.debt.reference} ({inst.plan.debt.customer.name}) is due on {inst.due_date}"},
            )
            stats["alerts_created"] += int(created)
    for plan in PaymentPlan.objects.filter(status=PaymentPlan.Status.BROKEN):
        _, created = Alert.objects.get_or_create(
            kind=Alert.Kind.BROKEN_PLAN, debt=plan.debt, due_date=today,
            defaults={"message": f"Payment plan #{plan.id} for {plan.debt.reference} ({plan.debt.customer.name}) is broken"},
        )
        stats["alerts_created"] += int(created)
    for debt in Debt.objects.exclude(status__in=[Debt.Status.SETTLED, Debt.Status.WRITTEN_OFF]):
        debt.refresh_status()
        if debt.due_date < today:
            _, created = Alert.objects.get_or_create(
                kind=Alert.Kind.OVERDUE, debt=debt, installment=None, due_date=debt.due_date,
                defaults={"message": f"Debt {debt.reference} ({debt.customer.name}) is overdue since {debt.due_date}"},
            )
            stats["alerts_created"] += int(created)
    return stats


BUCKETS = [(0, 30, "0-30"), (31, 60, "31-60"), (61, 90, "61-90"), (91, None, "90+")]


def aging_report(today=None) -> list[dict]:
    """Outstanding per customer split into days-overdue buckets; current debt goes to 0-30."""
    today = today or timezone.localdate()
    rows = []
    qs = Debt.objects.exclude(status__in=[Debt.Status.SETTLED, Debt.Status.WRITTEN_OFF]).select_related("customer", "customer__agent")
    per_customer: dict[int, dict] = {}
    for d in qs:
        row = per_customer.setdefault(
            d.customer_id,
            {"customer": d.customer.name, "agent": d.customer.agent.name if d.customer.agent else "",
             "0-30": Decimal("0"), "31-60": Decimal("0"), "61-90": Decimal("0"), "90+": Decimal("0"), "total": Decimal("0")},
        )
        days = max((today - d.due_date).days, 0)
        for lo, hi, label in BUCKETS:
            if days >= lo and (hi is None or days <= hi):
                row[label] += d.outstanding
                break
        row["total"] += d.outstanding
    for row in per_customer.values():
        for k in ("0-30", "31-60", "61-90", "90+", "total"):
            row[k] = str(row[k])
        rows.append(row)
    rows.sort(key=lambda r: r["customer"])
    return rows

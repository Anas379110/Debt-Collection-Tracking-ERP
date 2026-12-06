"""Seed collection agents, customers, debts, plans and payments.

Idempotent: skips when agents already exist.
"""
from datetime import timedelta
from decimal import Decimal

from django.core.management.base import BaseCommand
from django.utils import timezone

from debts.models import Customer, Debt, Payment
from debts.models import Agent
from debts.services import create_plan, refresh_overdues


class Command(BaseCommand):
    help = "Seed the initial collection data."

    def handle(self, *args, **options):
        if Agent.objects.exists():
            self.stdout.write("Data already seeded; skipping.")
            return
        today = timezone.localdate()
        sara = Agent.objects.create(name="Sara Khalil", phone="0555-101")
        omar = Agent.objects.create(name="Omar Haddad", phone="0555-102")
        acme = Customer.objects.create(name="Acme Market", phone="011-221", agent=sara, email="acme@example.com")
        noor = Customer.objects.create(name="Noor Pharmacy", phone="011-335", agent=sara)
        city = Customer.objects.create(name="City Electronics", phone="011-447", agent=omar)

        d1 = Debt.objects.create(customer=acme, principal=Decimal("2400.00"),
                                 issue_date=today - timedelta(days=70), due_date=today - timedelta(days=25),
                                 notes="Wholesale invoice balance")
        create_plan(d1, today - timedelta(days=20), 3, notes="3 monthly installments")
        first = d1.plans.get().installments.get(seq=1)
        Payment.objects.create(debt=d1, installment=first, amount=first.amount,
                               paid_on=first.due_date, method="transfer", notes="First installment")

        d2 = Debt.objects.create(customer=noor, principal=Decimal("850.00"),
                                 issue_date=today - timedelta(days=15), due_date=today + timedelta(days=5))
        create_plan(d2, today + timedelta(days=5), 2)

        Debt.objects.create(customer=city, principal=Decimal("5200.00"),
                            issue_date=today - timedelta(days=120), due_date=today - timedelta(days=95),
                            notes="Old equipment supply; under negotiation")
        Payment.objects.create(debt=d1, amount=Decimal("200.00"), paid_on=today - timedelta(days=2),
                               method="cash", notes="Partial extra payment")

        stats = refresh_overdues(today)
        self.stdout.write(f"Seeded 3 customers, 3 debts, 2 plans. Alerts: {stats}")

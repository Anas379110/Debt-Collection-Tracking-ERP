"""Daily collection alert generation; run via cron (e.g. Render Cron Job)."""
from django.core.management.base import BaseCommand

from debts.services import refresh_overdues


class Command(BaseCommand):
    help = "Refresh overdue states and generate collection alerts."

    def handle(self, *args, **options):
        self.stdout.write(str(refresh_overdues()))

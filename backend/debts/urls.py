from django.urls import include, path
from rest_framework.routers import DefaultRouter

from . import views

router = DefaultRouter()
router.register("agents", views.AgentViewSet)
router.register("customers", views.CustomerViewSet)
router.register("debts", views.DebtViewSet)
router.register("plans", views.PaymentPlanViewSet)
router.register("installments", views.InstallmentViewSet)
router.register("payments", views.PaymentViewSet)
router.register("alerts", views.AlertViewSet)

urlpatterns = [
    path("", include(router.urls)),
    path("dashboard/", views.dashboard),
    path("reports/aging/", views.aging),
    path("reports/aging.csv", views.aging_csv),
]

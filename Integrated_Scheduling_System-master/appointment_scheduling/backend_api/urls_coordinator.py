"""
Coordinator API: all endpoints under /api/coordinator/
Use: profile (login), customers, technicians, appointments, messages, hiring-applications, aircon-catalogs.
"""
from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    CoordinatorViewSet,
    CustomerViewSet,
    TechnicianViewSet,
    AppointmentViewSet,
    MessageViewSet,
    TechnicianHiringApplicationViewSet,
)
from .views.aircon_catalog_views import AirconCatalogViewSet

router = DefaultRouter()
router.register(r'profile', CoordinatorViewSet, basename='coordinator-profile')
router.register(r'customers', CustomerViewSet, basename='coordinator-customers')
router.register(r'technicians', TechnicianViewSet, basename='coordinator-technicians')
router.register(r'appointments', AppointmentViewSet, basename='coordinator-appointments')
router.register(r'messages', MessageViewSet, basename='coordinator-messages')
router.register(r'hiring-applications', TechnicianHiringApplicationViewSet, basename='coordinator-hiring-applications')
router.register(r'aircon-catalogs', AirconCatalogViewSet, basename='coordinator-aircon-catalogs')

urlpatterns = [
    path('', include(router.urls)),
]

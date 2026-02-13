"""
Technician API: all endpoints under /api/technician/
Use: profile (login, CRUD), appointments, availability.
"""
from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    TechnicianViewSet,
    AppointmentViewSet,
    TechnicianAvailabilityViewSet,
    CustomerViewSet,
)

router = DefaultRouter()
router.register(r'profile', TechnicianViewSet, basename='technician-profile')
router.register(r'appointments', AppointmentViewSet, basename='technician-appointments')
router.register(r'availability', TechnicianAvailabilityViewSet, basename='technician-availability')
router.register(r'customers', CustomerViewSet, basename='technician-customers')  # read-only for viewing customer details

urlpatterns = [
    path('', include(router.urls)),
]

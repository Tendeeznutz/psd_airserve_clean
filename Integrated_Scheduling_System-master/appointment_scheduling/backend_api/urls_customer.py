"""
Customer API: all endpoints under /api/customer/
Use: profile (login, CRUD), aircon-devices, appointments, messages.
"""
from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    CustomerViewSet,
    CustomerAirconDeviceViewSet,
    AppointmentViewSet,
    MessageViewSet,
)

router = DefaultRouter()
router.register(r'profile', CustomerViewSet, basename='customer-profile')
router.register(r'aircon-devices', CustomerAirconDeviceViewSet, basename='customer-aircon-devices')
router.register(r'appointments', AppointmentViewSet, basename='customer-appointments')
router.register(r'messages', MessageViewSet, basename='customer-messages')

urlpatterns = [
    path('', include(router.urls)),
]

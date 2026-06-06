from django.urls import path

from . import views

urlpatterns = [
    path("api/health/", views.health),
    path("api/dashboard/", views.dashboard),
    path("health/", views.health),
    path("dashboard/", views.dashboard),
]

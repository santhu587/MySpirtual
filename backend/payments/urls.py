from django.urls import path
from . import views

urlpatterns = [
    path('create-order/', views.create_order),
    path('verify/', views.verify_payment),
]

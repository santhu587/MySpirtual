from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import PanditViewSet

router = DefaultRouter()
router.register(r'', PanditViewSet, basename='pandit')

urlpatterns = [
    path('', include(router.urls)),
]

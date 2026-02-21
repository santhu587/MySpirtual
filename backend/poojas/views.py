from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticatedOrReadOnly, IsAdminUser

from .models import Pooja
from .serializers import PoojaSerializer, PoojaListSerializer


class PoojaViewSet(viewsets.ModelViewSet):
    queryset = Pooja.objects.filter(is_active=True)
    serializer_class = PoojaSerializer

    def get_queryset(self):
        if self.request.user.is_authenticated and (self.request.user.is_staff or getattr(self.request.user, 'role', None) == 'ADMIN'):
            return Pooja.objects.all()
        return Pooja.objects.filter(is_active=True)

    def get_serializer_class(self):
        if self.action == 'list':
            return PoojaListSerializer
        return PoojaSerializer

    def get_permissions(self):
        if self.action in ('create', 'update', 'partial_update', 'destroy'):
            return [IsAdminUser()]
        return [IsAuthenticatedOrReadOnly()]

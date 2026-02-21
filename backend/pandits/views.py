from rest_framework import viewsets, status
from rest_framework.permissions import AllowAny, IsAdminUser
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import Pandit
from .serializers import (
    PanditCreateSerializer,
    PanditPublicSerializer,
    PanditListSerializer,
    PanditAdminSerializer,
)


class PanditViewSet(viewsets.ModelViewSet):
    queryset = Pandit.objects.all()

    def get_queryset(self):
        if self.request.user.is_authenticated and (self.request.user.is_staff or getattr(self.request.user, 'role', None) == 'ADMIN'):
            return Pandit.objects.all()
        return Pandit.objects.filter(is_verified=True, is_active=True)

    def get_serializer_class(self):
        if self.action == 'create':
            return PanditCreateSerializer
        if self.request.user.is_authenticated and (self.request.user.is_staff or getattr(self.request.user, 'role', None) == 'ADMIN'):
            return PanditAdminSerializer
        if self.action == 'list':
            return PanditListSerializer
        return PanditPublicSerializer

    def get_permissions(self):
        if self.action in ('list', 'retrieve', 'create'):
            return [AllowAny()]
        if self.action in ('update', 'partial_update', 'destroy'):
            return [IsAdminUser()]
        return super().get_permissions()

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        instance = serializer.save()
        return Response(
            {'id': instance.id, 'full_name': instance.full_name, 'message': 'Application submitted. You will appear in Django Admin → Pandits (unverified) until approved.'},
            status=status.HTTP_201_CREATED,
        )

    @action(detail=True, methods=['post'], permission_classes=[IsAdminUser])
    def approve(self, request, pk=None):
        pandit = self.get_object()
        pandit.is_verified = True
        pandit.is_active = True
        pandit.save()
        return Response(PanditAdminSerializer(pandit).data)

    @action(detail=True, methods=['post'], permission_classes=[IsAdminUser])
    def reject(self, request, pk=None):
        pandit = self.get_object()
        pandit.is_verified = False
        pandit.is_active = False
        pandit.save()
        return Response(PanditAdminSerializer(pandit).data)

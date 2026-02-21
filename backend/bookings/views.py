from rest_framework import viewsets, status
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from rest_framework.decorators import action

from .models import Booking
from .serializers import BookingSerializer, BookingCreateSerializer, BookingAdminUpdateSerializer


class BookingViewSet(viewsets.ModelViewSet):
    serializer_class = BookingSerializer

    def get_queryset(self):
        if self.request.user.is_staff or getattr(self.request.user, 'role', None) == 'ADMIN':
            return Booking.objects.all().select_related('user', 'pooja', 'pandit')
        return Booking.objects.filter(user=self.request.user).select_related('pooja', 'pandit')

    def get_serializer_class(self):
        if self.action == 'create':
            return BookingCreateSerializer
        if self.action in ('update', 'partial_update') and (self.request.user.is_staff or getattr(self.request.user, 'role', None) == 'ADMIN'):
            return BookingAdminUpdateSerializer
        return BookingSerializer

    def get_permissions(self):
        return [IsAuthenticated()]

    def create(self, request, *args, **kwargs):
        self.serializer_class = BookingCreateSerializer
        return super().create(request, *args, **kwargs)

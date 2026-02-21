from rest_framework import serializers
from .models import Booking
from poojas.serializers import PoojaListSerializer
from pandits.serializers import PanditListSerializer


class BookingSerializer(serializers.ModelSerializer):
    pooja_detail = PoojaListSerializer(source='pooja', read_only=True)
    pandit_detail = PanditListSerializer(source='pandit', read_only=True)
    user_display = serializers.SerializerMethodField()

    class Meta:
        model = Booking
        fields = (
            'id', 'user', 'user_display', 'pandit', 'pooja', 'pooja_detail', 'pandit_detail',
            'booking_date', 'booking_time', 'address', 'district', 'total_amount',
            'status', 'payment_status', 'razorpay_order_id', 'razorpay_payment_id',
            'created_at'
        )
        read_only_fields = ('user', 'status', 'payment_status', 'razorpay_order_id', 'razorpay_payment_id')

    def get_user_display(self, obj):
        if not obj.user_id:
            return None
        return getattr(obj.user, 'email', None) or getattr(obj.user, 'username', str(obj.user_id))

    def create(self, validated_data):
        validated_data['user'] = self.context['request'].user
        return super().create(validated_data)


class BookingCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Booking
        fields = (
            'id', 'pooja', 'booking_date', 'booking_time', 'address', 'district',
            'total_amount'
        )
        read_only_fields = ('id',)

    def create(self, validated_data):
        validated_data['user'] = self.context['request'].user
        from poojas.models import Pooja
        pooja = validated_data.get('pooja')
        if pooja:
            validated_data['total_amount'] = pooja.base_price  # system calculates
        instance = super().create(validated_data)
        # When payments are not integrated: confirm booking directly
        from .models import Booking
        if not getattr(instance, 'razorpay_order_id', None):
            instance.status = Booking.Status.CONFIRMED
            instance.payment_status = Booking.PaymentStatus.PENDING
            instance.save(update_fields=['status', 'payment_status'])
        return instance


class BookingAdminUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Booking
        fields = ('pandit', 'status', 'payment_status')

from django.contrib import admin
from django.utils.html import format_html
from .models import Booking


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = (
        'id', 'user', 'pooja', 'assigned_pandit', 'booking_date', 'booking_time',
        'district', 'total_amount', 'status', 'payment_status', 'created_at',
    )
    list_filter = ('status', 'payment_status', 'booking_date')
    search_fields = ('user__email', 'user__username', 'address', 'district', 'id', 'pandit__full_name')
    raw_id_fields = ('user', 'pooja')
    autocomplete_fields = ('pandit',)
    list_editable = ('status', 'payment_status')
    readonly_fields = ('created_at', 'razorpay_order_id', 'razorpay_payment_id')

    fieldsets = (
        ('Booking details', {
            'fields': ('user', 'pooja', 'pandit', 'booking_date', 'booking_time', 'total_amount'),
        }),
        ('Address', {
            'fields': ('address', 'district'),
        }),
        ('Status', {
            'fields': ('status', 'payment_status'),
        }),
        ('Payment (Razorpay)', {
            'fields': ('razorpay_order_id', 'razorpay_payment_id'),
        }),
        ('Meta', {
            'fields': ('created_at',),
        }),
    )

    def get_queryset(self, request):
        return super().get_queryset(request).select_related('user', 'pooja', 'pandit')

    @admin.display(description='Assigned Pandit')
    def assigned_pandit(self, obj):
        if obj.pandit_id:
            return obj.pandit.full_name
        return format_html('<span style="color: #999;">— Not assigned</span>')

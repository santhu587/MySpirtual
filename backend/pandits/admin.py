from django.contrib import admin
from django.utils.html import format_html
from .models import Pandit


@admin.register(Pandit)
class PanditAdmin(admin.ModelAdmin):
    list_display = (
        'full_name', 'phone', 'email', 'district', 'language',
        'experience_years', 'sampradaya', 'is_verified', 'is_active',
        'bookings_count', 'status_badge', 'created_at',
    )
    list_filter = ('is_verified', 'is_active', 'district')
    search_fields = ('full_name', 'email', 'phone', 'district', 'language')
    list_editable = ('is_verified', 'is_active')
    readonly_fields = ('created_at',)
    actions = ['approve_pandits', 'reject_pandits']

    def get_queryset(self, request):
        return super().get_queryset(request).prefetch_related('bookings')

    @admin.display(description='Bookings')
    def bookings_count(self, obj):
        n = obj.bookings.count() if obj.pk else 0
        if n:
            return format_html('<a href="/admin/bookings/booking/?pandit__id__exact={}">{}</a>', obj.pk, n)
        return '0'

    fieldsets = (
        ('Form details (from onboarding)', {
            'fields': (
                'full_name', 'phone', 'email', 'district', 'language',
                'sampradaya', 'experience_years', 'intro_video_url',
            ),
        }),
        ('Media', {
            'fields': ('profile_image',),
        }),
        ('Admin status', {
            'fields': ('is_verified', 'is_active', 'created_at'),
        }),
    )

    @admin.display(description='Status')
    def status_badge(self, obj):
        if obj.is_verified and obj.is_active:
            return format_html('<span style="color: green;">✓ Verified</span>')
        if not obj.is_verified:
            return format_html('<span style="color: orange;">Pending</span>')
        return format_html('<span style="color: red;">Inactive</span>')

    @admin.action(description='Approve selected pandits')
    def approve_pandits(self, request, queryset):
        updated = queryset.update(is_verified=True, is_active=True)
        self.message_user(request, f'{updated} pandit(s) approved.')

    @admin.action(description='Reject / deactivate selected pandits')
    def reject_pandits(self, request, queryset):
        updated = queryset.update(is_verified=False, is_active=False)
        self.message_user(request, f'{updated} pandit(s) rejected/deactivated.')

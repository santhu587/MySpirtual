from django.contrib import admin
from .models import Pooja


@admin.register(Pooja)
class PoojaAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'base_price', 'duration_minutes', 'requires_samagri', 'is_active')
    list_filter = ('category', 'is_active')
    search_fields = ('name', 'description')

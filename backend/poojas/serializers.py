from rest_framework import serializers
from .models import Pooja


class PoojaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Pooja
        fields = (
            'id', 'name', 'description', 'duration_minutes', 'base_price',
            'category', 'image', 'requires_samagri', 'is_active', 'created_at'
        )


class PoojaListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Pooja
        fields = ('id', 'name', 'description', 'duration_minutes', 'base_price', 'category', 'image', 'requires_samagri')

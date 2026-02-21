from rest_framework import serializers
from .models import Pandit


class PanditCreateSerializer(serializers.ModelSerializer):
    """Public pandit onboarding – name, experience, sampradaya only."""
    full_name = serializers.CharField(max_length=120, required=True)
    experience_years = serializers.IntegerField(required=True, min_value=0)
    sampradaya = serializers.CharField(max_length=80, required=True, allow_blank=False)

    class Meta:
        model = Pandit
        fields = ('id', 'full_name', 'experience_years', 'sampradaya')
        read_only_fields = ('id',)

    def create(self, validated_data):
        # Set optional fields explicitly so the record is always created
        return Pandit.objects.create(
            full_name=validated_data['full_name'],
            experience_years=validated_data['experience_years'],
            sampradaya=validated_data['sampradaya'],
            phone='',
            email='',
            district='',
            language='',
            is_verified=False,
            is_active=True,
        )


class PanditPublicSerializer(serializers.ModelSerializer):
    class Meta:
        model = Pandit
        fields = (
            'id', 'full_name', 'phone', 'email', 'district', 'language',
            'sampradaya', 'experience_years', 'profile_image', 'intro_video_url',
            'is_verified', 'created_at'
        )
        read_only_fields = ('is_verified',)


class PanditListSerializer(serializers.ModelSerializer):
    """For listings: only verified, active pandits."""
    class Meta:
        model = Pandit
        fields = (
            'id', 'full_name', 'district', 'language', 'sampradaya', 'experience_years',
            'profile_image', 'is_verified'
        )


class PanditAdminSerializer(serializers.ModelSerializer):
    class Meta:
        model = Pandit
        fields = '__all__'

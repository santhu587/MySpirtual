from django.db import models


class Pandit(models.Model):
    full_name = models.CharField(max_length=120)
    phone = models.CharField(max_length=15, blank=True, default='')
    email = models.EmailField(blank=True, default='')
    district = models.CharField(max_length=80, blank=True, default='')
    language = models.CharField(max_length=80, blank=True, default='')
    sampradaya = models.CharField(max_length=80, blank=True, default='')
    experience_years = models.PositiveIntegerField(default=0)
    profile_image = models.ImageField(upload_to='pandits/', blank=True, null=True)
    intro_video_url = models.URLField(blank=True)
    is_verified = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['district']),
            models.Index(fields=['is_verified', 'is_active']),
        ]

    def __str__(self):
        return self.full_name

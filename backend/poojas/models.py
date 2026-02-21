from django.db import models


class Pooja(models.Model):
    class Category(models.TextChoices):
        GRIHA_PRAVESH = 'GRIHA_PRAVESH', 'Griha Pravesh'
        WEDDING = 'WEDDING', 'Wedding'
        FESTIVAL = 'FESTIVAL', 'Festival'
        ANCESTRAL = 'ANCESTRAL', 'Ancestral / Pitru'
        GENERAL = 'GENERAL', 'General'
        VASTU = 'VASTU', 'Vastu'
        OTHER = 'OTHER', 'Other'

    name = models.CharField(max_length=120)
    description = models.TextField()
    duration_minutes = models.PositiveIntegerField()
    base_price = models.DecimalField(max_digits=10, decimal_places=2)
    category = models.CharField(max_length=20, choices=Category.choices, default=Category.GENERAL)
    image = models.ImageField(upload_to='poojas/', blank=True, null=True)
    requires_samagri = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['category', 'name']
        indexes = [
            models.Index(fields=['category']),
            models.Index(fields=['is_active']),
        ]

    def __str__(self):
        return self.name

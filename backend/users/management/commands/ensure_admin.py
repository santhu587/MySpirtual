"""
Create a default superuser (admin) if none exists.
Use for first-time setup and deployment so Django admin login works.
"""
import os
from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model


class Command(BaseCommand):
    help = "Ensure a superuser 'admin' exists so Django admin login works."

    def add_arguments(self, parser):
        parser.add_argument(
            '--username',
            default='admin',
            help='Admin username (default: admin)',
        )
        parser.add_argument(
            '--password',
            default=None,
            help='Admin password (or set ADMIN_PASSWORD env var)',
        )

    def handle(self, *args, **options):
        User = get_user_model()
        username = options['username']
        password = options['password'] or os.environ.get('ADMIN_PASSWORD')
        if not password and os.environ.get('DEBUG', 'True').lower() == 'true':
            password = 'admin123'
        if not password:
            self.stdout.write(
                self.style.WARNING(
                    "Set ADMIN_PASSWORD env var or run: python manage.py ensure_admin --password YOUR_PASSWORD"
                )
            )
            return
        if User.objects.filter(username=username).exists():
            user = User.objects.get(username=username)
            if user.is_superuser:
                self.stdout.write(self.style.SUCCESS(f"Superuser '{username}' already exists. Admin login will work."))
                return
            user.is_staff = True
            user.is_superuser = True
            user.set_password(password)
            user.save()
            self.stdout.write(self.style.SUCCESS(f"Updated user '{username}' to superuser. Admin login will work."))
            return
        User.objects.create_superuser(username=username, password=password, email='admin@example.com')
        self.stdout.write(self.style.SUCCESS(f"Created superuser '{username}'. Log in at /admin/ with this username and password."))

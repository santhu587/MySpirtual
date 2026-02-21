from django.apps import AppConfig


def _patch_basecontext_copy():
    """Fix Django BaseContext.__copy__ on Python 3.14+ so subclasses (Context, RenderContext) keep their type and attributes (e.g. push_state)."""
    from copy import copy as copy_func
    from django.template.context import BaseContext
    if getattr(BaseContext, '_py314_copy_patched', False):
        return

    def __copy__(self):
        duplicate = object.__new__(self.__class__)
        duplicate.dicts = self.dicts[:]
        for key, value in self.__dict__.items():
            if key == 'dicts':
                continue
            try:
                if hasattr(value, '__copy__') and callable(getattr(value, '__copy__')):
                    setattr(duplicate, key, copy_func(value))
                else:
                    setattr(duplicate, key, value)
            except (TypeError, AttributeError):
                setattr(duplicate, key, value)
        return duplicate

    BaseContext.__copy__ = __copy__
    BaseContext._py314_copy_patched = True


class UsersConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'users'
    verbose_name = 'Users'

    def ready(self):
        _patch_basecontext_copy()

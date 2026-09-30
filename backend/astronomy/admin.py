from django.contrib import admin
from .models import Star, Galaxy, Planet, Asteroid

admin.site.register(Star)
admin.site.register(Galaxy)
admin.site.register(Planet)
admin.site.register(Asteroid)
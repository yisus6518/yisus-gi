from django.db import models

class Star(models.Model):
    name = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    image_url = models.URLField(max_length=1000, blank=True, null=True) # <- QO'SHILDI

    def __str__(self):
        return self.name

class Galaxy(models.Model):
    name = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    image_url = models.URLField(max_length=1000, blank=True, null=True) # <- QO'SHILDI

    def __str__(self):
        return self.name

class Planet(models.Model):
    name = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    image_url = models.URLField(max_length=1000, blank=True, null=True) # <- MANA SHU QATOR QO'SHILDI


    def __str__(self):
        return self.name

class Asteroid(models.Model):
    name = models.CharField(max_length=200)
    description = models.TextField(blank=True)

    def __str__(self):
        return self.name
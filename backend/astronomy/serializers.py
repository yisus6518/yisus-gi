from rest_framework import serializers
from .models import Star, Galaxy, Planet, Asteroid

class StarSerializer(serializers.ModelSerializer):
    class Meta:
        model = Star
        fields = '__all__'

class GalaxySerializer(serializers.ModelSerializer):
    class Meta:
        model = Galaxy
        fields = '__all__'

class PlanetSerializer(serializers.ModelSerializer):
    class Meta:
        model = Planet
        fields = '__all__'

class AsteroidSerializer(serializers.ModelSerializer):
    class Meta:
        model = Asteroid
        fields = '__all__'
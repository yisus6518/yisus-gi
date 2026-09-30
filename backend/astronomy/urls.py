from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import StarViewSet, GalaxyViewSet, PlanetViewSet, AsteroidViewSet, dummy_analyze, get_scan_result

router = DefaultRouter()
router.register("stars", StarViewSet)
router.register("galaxies", GalaxyViewSet)
router.register("planets", PlanetViewSet)
router.register("asteroids", AsteroidViewSet)

urlpatterns = [
    # Router barcha sayyoralar, yulduzlar uchun yo'llarni o'zi to'g'ri yaratadi
    path("", include(router.urls)),
    path("skyscan/analyze/", dummy_analyze),
    path("skyscan/result/<int:subid>/", get_scan_result), # Tahlil natijasini tekshiruvchi yangi yo'l
]
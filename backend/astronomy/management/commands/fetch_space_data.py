import requests
from django.core.management.base import BaseCommand
from astronomy.models import Planet 

class Command(BaseCommand):
    help = "Koinot jismlarini avtomatik bazaga qo'shish agenti 🚀"

    def handle(self, *args, **kwargs):
        self.stdout.write(self.style.WARNING("Agent ishga tushdi: Sayyoralar ma'lumotlari tortilmoqda... 🪐"))

        url = "https://api.le-systeme-solaire.net/rest/bodies"
        
        # Sizning shaxsiy API kalitingiz shu yerga ulandi
        API_KEY = "fea7310c-537e-441a-aed9-5635f193a39c"
        
        headers = {
            "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36",
            "Authorization": f"Bearer {API_KEY}"
        }
        
        try:
            response = requests.get(url, headers=headers)
            
            if response.status_code != 200:
                self.stdout.write(self.style.ERROR(f"API Xatosi! Kod: {response.status_code}\nJavob: {response.text[:200]}"))
                return

            data = response.json()
            planets = [body for body in data.get('bodies', []) if body.get('isPlanet')]

            for p in planets:
                name = p.get('englishName', 'Noma`lum')
                
                mass_info = p.get('mass') or {}
                mass_val = mass_info.get('massValue', 'Noma`lum')
                mass_exp = mass_info.get('massExponent', '')
                gravity = p.get('gravity', 'Noma`lum')
                
                desc = f"{name} - Quyosh tizimidagi sayyora. Massasi: {mass_val}x10^{mass_exp} kg. Tortishish kuchi: {gravity} m/s²."

                obj, created = Planet.objects.get_or_create(
                    name=name,
                    defaults={'description': desc}
                )
                
                if created:
                    self.stdout.write(self.style.SUCCESS(f"✅ Qo'shildi: {name}"))
                else:
                    self.stdout.write(self.style.NOTICE(f"⚡ Allaqachon bor: {name}"))

            self.stdout.write(self.style.SUCCESS("Barcha sayyoralar muvaffaqiyatli yuklandi! 🎉"))

        except Exception as e:
            self.stdout.write(self.style.ERROR(f"Xatolik yuz berdi: {str(e)}"))
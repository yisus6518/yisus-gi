from django.core.management.base import BaseCommand
from astronomy.models import Star, Galaxy, Planet, Asteroid

class Command(BaseCommand):
    help = 'Astronomik ma\'lumotlarni tozalab, yangidan kiritish'

    def handle(self, *args, **kwargs):
        # Eski ma'lumotlarni tozalash (xohlasangiz qoldirishingiz ҳам mumkin)
        Star.objects.all().delete()
        Galaxy.objects.all().delete()
        Planet.objects.all().delete()

        # 1. Yulduzlar
        stars_data = [
            {'name': 'Sirius', 'description': 'Sirius — tungi osmonning eng yorqin yulduzi.', 'image_url': 'https://upload.wikimedia.org/wikipedia/commons/2/2e/Sirius_A_and_B_artwork.jpg'},
            {'name': 'Polaris', 'description': 'Qutb yulduzi — Kichik Ayiq yulduz turkumidagi yorqin yulduz.', 'image_url': 'https://upload.wikimedia.org/wikipedia/commons/b/b8/Polaris_A_and_B_in_visible_light_with_Hubble.jpg'},
            {'name': 'Betelgeuse', 'description': 'Orion yulduz turkumidagi qizil o‘ta gigant yulduz.', 'image_url': 'https://upload.wikimedia.org/wikipedia/commons/a/fbf/Betelgeuse_and_its_surroundings_-_ALMA.jpg'},
            {'name': 'Vega', 'description': 'Lira yulduz turkumidagi eng yorqin yulduz.', 'image_url': 'https://upload.wikimedia.org/wikipedia/commons/e/e4/Vega_HST.jpg'},
            {'name': 'Rigel', 'description': 'Orion yulduz turkumidagi ko‘k o‘ta gigant yulduz.', 'image_url': 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Rigel_by_ALMA.jpg'},
            {'name': 'Antares', 'description': 'Chayon yulduz turkumidagi qizil o‘ta gigant.', 'image_url': 'https://upload.wikimedia.org/wikipedia/commons/d/dc/Antares_-_VLT_%28ESO%29.jpg'}
        ]

        for data in stars_data:
            Star.objects.create(**data)

        # 2. Sayyoralar
        planets_data = [
            {'name': 'Mercury', 'description': 'Merkuriy — Quyosh sistemasidagi eng kichik va Quyoshga eng yaqin sayyora.', 'image_url': 'https://upload.wikimedia.org/wikipedia/commons/d/d9/Mercury_in_color_-_Prockter07_centered.jpg'},
            {'name': 'Venus', 'description': 'Venera — Quyosh sistemasida Quyoshdan uzoqligi bo‘yicha ikkinchi sayyora.', 'image_url': 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Venus-real_color.jpg'},
            {'name': 'Earth', 'description': 'Yer — bizning ona sayyoramiz, hayot mavjud bo‘lgan yagona osmon jismidir.', 'image_url': 'https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg'},
            {'name': 'Mars', 'description': 'Mars — Quyosh sistemasidagi to‘rtinchi sayyora, Qizil sayyora.', 'image_url': 'https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg'},
            {'name': 'Jupiter', 'description': 'Yupiter — Quyosh sistemasidagi eng katta sayyora, gaz giganti.', 'image_url': 'https://upload.wikimedia.org/wikipedia/commons/2/2b/Jupiter_and_its_shrunken_Great_Red_Spot.jpg'},
            {'name': 'Saturn', 'description': 'Saturn — o‘zining ulkan va ko‘rkam halqalari bilan mashhur sayyora.', 'image_url': 'https://upload.wikimedia.org/wikipedia/commons/c/c7/Saturn_during_Equinox.jpg'},
            {'name': 'Uranus', 'description': 'Uran — o‘z o‘qi atrofida yotiq holatda aylanuvchi muz giganti.', 'image_url': 'https://upload.wikimedia.org/wikipedia/commons/3/3d/Uranus2.jpg'},
            {'name': 'Neptune', 'description': 'Neptun — Quyosh sistemasidagi eng tashqi muz giganti sayyora.', 'image_url': 'https://upload.wikimedia.org/wikipedia/commons/5/56/Neptune_Full_Disk_-_Voyager_2_%28rotated%29.jpg'}
        ]

        for data in planets_data:
            Planet.objects.create(**data)

        # 3. Galaktikalar
        galaxies_data = [
            {'name': 'Andromeda Galaxy (M31)', 'description': 'Bizning Somon Yo‘limizga eng yaqin yirik spiral galaktika.', 'image_url': 'https://upload.wikimedia.org/wikipedia/commons/c/c7/Andromeda_Galaxy_with_Halpha_%282022%29.jpg'},
            {'name': 'Milky Way', 'description': 'Bizning Quyosh sistemamiz joylashgan ulkan spiral galaktika.', 'image_url': 'https://upload.wikimedia.org/wikipedia/commons/8/8e/Milky_Way_Galactic_Center.jpg'},
            {'name': 'Sombrero Galaxy (M104)', 'description': 'Bodomsimon yoki shlyapaga o‘xshash o‘ziga xos spiral galaktika.', 'image_url': 'https://upload.wikimedia.org/wikipedia/commons/5/5e/M104_ngc4594_sombrero_galaxy_hi-res.jpg'},
            {'name': 'Whirlpool Galaxy (M51)', 'description': 'Girdob ko‘rinishidagi mashhur o‘zaro ta’sir qiluvchi galaktika.', 'image_url': 'https://upload.wikimedia.org/wikipedia/commons/d/db/M51_Hubble_Reprocess_2005.jpg'},
            {'name': 'Triangulum Galaxy (M33)', 'description': 'Mahalliy guruhdagi uchinchi yirik spiral galaktika.', 'image_url': 'https://upload.wikimedia.org/wikipedia/commons/c/c3/M33_Halpha_LRGB_WIRCam_%28Montreal%29.jpg'}
        ]

        for data in galaxies_data:
            Galaxy.objects.create(**data)

        self.stdout.write(self.style.SUCCESS('Ma\'lumotlar muvaffaqiyatli yangilandi va rasmlar to\'g\'rilandi! 🚀'))
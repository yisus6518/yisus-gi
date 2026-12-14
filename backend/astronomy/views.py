import json
import requests
from rest_framework import viewsets
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Star, Galaxy, Planet, Asteroid
from .serializers import StarSerializer, GalaxySerializer, PlanetSerializer, AsteroidSerializer

# Obyektlarni frontendga yuboruvchi ViewSet'lar
class StarViewSet(viewsets.ModelViewSet):
    queryset = Star.objects.all()
    serializer_class = StarSerializer

class GalaxyViewSet(viewsets.ModelViewSet):
    queryset = Galaxy.objects.all()
    serializer_class = GalaxySerializer

class PlanetViewSet(viewsets.ModelViewSet):
    queryset = Planet.objects.all()
    serializer_class = PlanetSerializer

class AsteroidViewSet(viewsets.ModelViewSet):
    queryset = Asteroid.objects.all()
    serializer_class = AsteroidSerializer

# --- Astrometry tizimi ---
ASTROMETRY_API_KEY = " hrwubhznktdypcnr"

@api_view(['POST'])
def dummy_analyze(request):
    if 'image' not in request.FILES:
        return Response({"error": "Iltimos, rasm yuklang!"}, status=400)
        
    image_file = request.FILES['image']

    # Ustozingiz aytganidek va hujjatda so'ralganidek, Login sarlavhalarini (headers) tayyorlaymiz
    headers = {
        'Referer': 'https://nova.astrometry.net/api/login'
    }

    try:
        # 1-qadam: Login qilib, sessiya olish (so'rovga headers qo'shildi)
        login_url = "https://nova.astrometry.net/api/login"
        api_key = ASTROMETRY_API_KEY.strip()
        login_data = {'apikey': api_key}
        
        res = requests.post(login_url, data={'request-json': json.dumps(login_data)}, headers=headers)
        res_data = res.json()
        
        session_key = res_data.get('session')
        
        if not session_key:
            return Response({"error": f"Astrometry ruxsat bermadi: {res.text}"}, status=401)

        # 2-qadam: Sessiya (ruxsat) olingach, rasmni Astrometry'ga yuklash
        upload_url = "https://nova.astrometry.net/api/upload"
        upload_data = {'request-json': json.dumps({'session': session_key})}
        files = {'file': (image_file.name, image_file.read())}

        # Rasm yuborishda ham login sarlavhasini qo'shib yuboramiz
        upload_res = requests.post(upload_url, data=upload_data, files=files, headers=headers)
        upload_result = upload_res.json()

        if upload_result.get('status') == 'success':
            return Response({
                "message": "Rasm tahlil uchun Astrometry'ga muvaffaqiyatli yuborildi! 🚀",
                "subid": upload_result.get('subid')
            })
        else:
            return Response({"error": f"Yuklashda xatolik: {upload_res.text}"}, status=400)

    except Exception as e:
        return Response({"error": f"Server xatosi: {str(e)}"}, status=500)


@api_view(['GET'])
def get_scan_result(request, subid):
    headers = {
        'Referer': 'https://nova.astrometry.net/api/login'
    }
    
    try:
        sub_url = f"https://nova.astrometry.net/api/submissions/{subid}"
        sub_res = requests.get(sub_url, headers=headers)
        sub_data = sub_res.json()
            
        jobs = sub_data.get('jobs', [])
        
        if not jobs or jobs[0] is None:
            return Response({"status": "processing", "message": "Rasm navbatga qo'yildi... Kutib turing."})
        
        job_id = jobs[0] 
        
        job_url = f"https://nova.astrometry.net/api/jobs/{job_id}"
        job_res = requests.get(job_url, headers=headers)
        job_data = job_res.json()
        
        if job_data.get('status') != 'success':
            return Response({"status": "processing", "message": "Yulduzlar geometriyasi aniqlanmoqda..."})
        
        ann_url = f"https://nova.astrometry.net/api/jobs/{job_id}/annotations/"
        ann_res = requests.get(ann_url, headers=headers)
        ann_data = ann_res.json()
        
        annotations = ann_data.get('annotations', [])
        enriched_annotations = []
        
        for ann in annotations:
            names = ann.get('names', [])
            obj_name = names[0] if names else None
            
            wiki_image = None
            wiki_description = None
            
            if obj_name:
                # Wikipedia API orqali qidirish (ismdagi ortiqcha belgilarni tozalab yuboramiz)
                clean_name = obj_name.split('/')[0].strip()
                wiki_url = f"https://en.wikipedia.org/api/rest_v1/page/summary/{clean_name}"
                
                try:
                    wiki_res = requests.get(wiki_url, timeout=3, headers={'User-Agent': 'SkyScanApp/1.0'})
                    if wiki_res.status_code == 200:
                        wiki_json = wiki_res.json()
                        wiki_description = wiki_json.get('extract')
                        
                        # Agar rasmi bo'lsa olamiz
                        if 'thumbnail' in wiki_json:
                            wiki_image = wiki_json['thumbnail'].get('source')
                except Exception:
                    pass 
            
            ann['wiki_image'] = wiki_image
            ann['wiki_description'] = wiki_description
            enriched_annotations.append(ann)
        
        return Response({
            "status": "success", 
            "annotations": enriched_annotations
        })
        
    except Exception as e:
        return Response({"status": "error", "message": str(e)}, status=500)
        
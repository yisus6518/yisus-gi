const API_BASE = "http://127.0.0.1:8000/api";
let currentLang = 'en'; // Boshlang'ich tilni belgilab olamiz

// --- 1. UI (TUGMA VA OYNALAR) UCHUN TARJIMA LUG'ATI ---
const translations = {
    uz: {
        subtitle: "Tungi osmon rasmini yuklang va yulduzlarni aniqlang",
        btnScanTitle: "Sky Scan",
        btnScanDesc: "Astrometry AI orqali rasmdagi yulduzlarni topish",
        btnInfoTitle: "Galactic Information",
        btnInfoDesc: "Koinot obyektlari haqida ensiklopedik ma'lumotlar",
        backHome: "← Orqaga (Home)",
        footerText: "Yisus tomonidan yaratilgan",
        starsCategory: "Yulduzlar",
        galaxiesCategory: "Galaktikalar",
        planetsCategory: "Sayyoralar",
        selectCategory: "Yuqoridagi kategoriyalardan birini tanlang...",
        dragDrop: "Rasmni shu yerga tashlang",
        or: "yoki",
        chooseImage: "Rasm tanlash",
        loading: "Ma'lumotlar yuklanmoqda... 🚀",
        noData: "Hozircha bu bo'limda ma'lumot yo'q.",
        serverErr: "Xatolik: Server ishlamayapti.",
        sending: "Rasmingiz Astrometry tarmog'iga yuborilmoqda... 🚀",
        accepted: "✅ Rasm qabul qilindi!",
        searching: "Koinot xaritasidan qidirilmoqda... Kuting ⏳",
        successResult: "🎉 Tahlil Muvaffaqiyatli Yakunlandi!",
        notFound: "Afsuski, rasmdan birorta ham aniq yulduz turkumi topilmadi (rasm xira bo'lishi mumkin).",
        newImage: "Yangi rasm yuklash",
        errUnknown: "Noma'lum xato yuz berdi",
        errNetwork: "Server bilan bog'lanib bo'lmadi. Backend yoniqligini tekshiring.",
        errProcess: "Tahlil qilishda xatolik yuz berdi",
        errCheck: "Natijani tekshirishda tarmoq xatosi yuz berdi.",
        errTitle: "❌ Xatolik yuz berdi",
        btnRetry: "Qayta urinib ko'rish"
    },
    ru: {
        subtitle: "Загрузите фото ночного неба для определения звезд",
        btnScanTitle: "Скай Скан (Sky Scan)",
        btnScanDesc: "Поиск звезд на фото с помощью Astrometry AI",
        btnInfoTitle: "Галактическая информация",
        btnInfoDesc: "Энциклопедические данные об объектах космоса",
        backHome: "← Назад (Главная)",
        footerText: "Создано Yisus",
        starsCategory: "Звезды",
        galaxiesCategory: "Галактики",
        planetsCategory: "Планеты",
        selectCategory: "Выберите одну из категорий выше...",
        dragDrop: "Перетащите изображение сюда",
        or: "или",
        chooseImage: "Выбрать изображение",
        loading: "Данные загружаются... 🚀",
        noData: "Пока в этом разделе нет данных.",
        serverErr: "Ошибка: Сервер не работает.",
        sending: "Ваше фото отправляется в сеть Astrometry... 🚀",
        accepted: "✅ Фото принято!",
        searching: "Поиск по карте космоса... Подождите ⏳",
        successResult: "🎉 Анализ успешно завершен!",
        notFound: "К сожалению, на фото не найдено ни одного созвездия (возможно, фото размыто).",
        newImage: "Загрузить новое фото",
        errUnknown: "Произошла неизвестная ошибка",
        errNetwork: "Не удалось связаться с сервером. Проверьте бэкенд.",
        errProcess: "Ошибка при анализе",
        errCheck: "Ошибка сети при проверке результата.",
        errTitle: "❌ Произошла ошибка",
        btnRetry: "Попробовать снова"
    },
    en: {
        subtitle: "Upload your night sky photo to identify stars",
        btnScanTitle: "Sky Scan",
        btnScanDesc: "Find stars in your photo using Astrometry AI",
        btnInfoTitle: "Galactic Information",
        btnInfoDesc: "Encyclopedic data about space objects",
        backHome: "← Back (Home)",
        footerText: "Created by Yisus",
        starsCategory: "Stars",
        galaxiesCategory: "Galaxies",
        planetsCategory: "Planets",
        selectCategory: "Select one of the categories above...",
        dragDrop: "Drag & drop your image here",
        or: "or",
        chooseImage: "Choose Image",
        loading: "Loading data... 🚀",
        noData: "No data available in this section yet.",
        serverErr: "Error: Server is down.",
        sending: "Sending your image to Astrometry network... 🚀",
        accepted: "✅ Image accepted!",
        searching: "Searching the cosmic map... Please wait ⏳",
        successResult: "🎉 Analysis Successfully Completed!",
        notFound: "Unfortunately, no clear constellations were found (image might be blurry).",
        newImage: "Upload new image",
        errUnknown: "An unknown error occurred",
        errNetwork: "Could not connect to the server. Check if backend is running.",
        errProcess: "Error occurred during analysis",
        errCheck: "Network error while checking the result.",
        errTitle: "❌ An error occurred",
        btnRetry: "Try again"
    }
};

// --- 2. BAZADAN KELADIGAN MA'LUMOTLAR UCHUN LUG'AT (TO'LIQ VERSİYASI) ---
const dbTranslations = {
    // YULDUZLAR VA GALAKTIKALAR
    "Sirius": {
        ru: { name: "Сириус", desc: "Самая яркая звезда на ночном небе. Находится в созвездии Большого Пса." },
        en: { name: "Sirius", desc: "The brightest star in the night sky. Located in the constellation Canis Major." }
    },
    "Betelgeyze": {
        ru: { name: "Бетельгейзе", desc: "Красный сверхгигант в созвездии Ориона. Огромная умирающая звезда." },
        en: { name: "Betelgeuse", desc: "A red supergiant in the constellation Orion. A massive dying star." }
    },
    "Neytron Yulduzlari": {
        ru: { name: "Нейтронные звезды", desc: "Самые плотные объекты во Вселенной." },
        en: { name: "Neutron Stars", desc: "The densest objects in the universe." }
    },
    "Somon Yo'li (Milky Way)": {
        ru: { name: "Млечный Путь", desc: "Наша родная галактика. Содержит более 100 миллиардов звезд." },
        en: { name: "Milky Way", desc: "Our home galaxy. Contains over 100 billion stars." }
    },
    "Andromeda": {
        ru: { name: "Андромеда", desc: "Ближайшая крупная галактика, которая движется к нам." },
        en: { name: "Andromeda", desc: "The closest major galaxy to us, moving towards the Milky Way." }
    },
    "Sombrero": {
        ru: { name: "Сомбреро", desc: "Прекрасная галактика в форме шляпы с толстым пылевым кольцом." },
        en: { name: "Sombrero", desc: "A beautiful hat-shaped galaxy with a thick dust ring." }
    },

    // SAYYORALAR (Barcha nom variantlari)
    "Jupiter": {
        ru: { name: "Юпитер", desc: "Юпитер - самая большая планета в Солнечной системе." },
        en: { name: "Jupiter", desc: "Jupiter - the largest planet in the Solar System." }
    },
    "Yupiter": {
        ru: { name: "Юпитер", desc: "Юпитер - самая большая планета в Солнечной системе. Ее красное пятно — это гигантский шторм." },
        en: { name: "Jupiter", desc: "Jupiter - the largest planet in the Solar System. Its red spot is actually a giant storm." }
    },
    "Mars": {
        ru: { name: "Марс", desc: "Марс - красная планета. Здесь находится вулкан Олимп." },
        en: { name: "Mars", desc: "Mars - the Red Planet. Home to Olympus Mons." }
    },
    "Mercury": {
        ru: { name: "Меркурий", desc: "Меркурий - самая маленькая планета Солнечной системы." },
        en: { name: "Mercury", desc: "Mercury - the smallest planet in the Solar System." }
    },
    "Saturn": {
        ru: { name: "Сатурн", desc: "Сатурн - газовый гигант, известный своими великолепными кольцами." },
        en: { name: "Saturn", desc: "Saturn - a gas giant famous for its stunning ring system." }
    },
    "Earth": {
        ru: { name: "Земля", desc: "Земля - планета в Солнечной системе. Наш дом." },
        en: { name: "Earth", desc: "Earth - a planet in the Solar System. Our home." }
    },
    "Venus": {
        ru: { name: "Венера", desc: "Венера - самая горячая планета в Солнечной системе." },
        en: { name: "Venus", desc: "Venus - the hottest planet in the Solar System." }
    },
    "Venera": {
        ru: { name: "Венера", desc: "Венера - самая горячая планета. Идут дожди из серной кислоты." },
        en: { name: "Venus", desc: "Venus - the hottest planet. It rains sulfuric acid." }
    },
    "Uranus": {
        ru: { name: "Уран", desc: "Уран - ледяной гигант." },
        en: { name: "Uranus", desc: "Uranus - an ice giant." }
    },
    "Neptune": {
        ru: { name: "Нептун", desc: "Нептун - восьмая планета от Солнца." },
        en: { name: "Neptune", desc: "Neptune - the eighth planet from the Sun." }
    }
};

// --- TILNI O'ZGARTIRISH FUNKSIYASI ---
function changeLanguage(lang) {
    currentLang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            el.innerText = translations[lang][key];
        }
    });
}

// Boshlang'ich tilni yuklash
window.onload = () => changeLanguage('en');

// --- OYNALARNI BOSHQARISH ---
function openScanScreen() {
    document.getElementById('home-screen').style.display = 'none';
    document.getElementById('scan-screen').style.display = 'flex';
}
function closeScanScreen() {
    document.getElementById('scan-screen').style.display = 'none';
    document.getElementById('home-screen').style.display = 'flex';
}
function openInfoScreen() {
    document.getElementById('home-screen').style.display = 'none';
    document.getElementById('info-screen').style.display = 'flex';
}
function closeInfoScreen() {
    document.getElementById('info-screen').style.display = 'none';
    document.getElementById('home-screen').style.display = 'flex';
}

// --- RASM YUKLASH VA JO'NATISH ---
let uploadedImageURL = "";

async function uploadImage(input) {
    if (!input.files || input.files.length === 0) return;
    const t = translations[currentLang];

    const file = input.files[0];
    uploadedImageURL = URL.createObjectURL(file);

    const formData = new FormData();
    formData.append('image', file);

    document.querySelector('.upload-section').style.display = 'none';
    const resultsDiv = document.getElementById('analysis-results');
    resultsDiv.style.display = 'block';
    resultsDiv.innerHTML = `<h3 style="color: #ffcf99; margin-bottom: 20px;">${t.sending}</h3>`;

    try {
        const response = await fetch(`${API_BASE}/skyscan/analyze/`, {
            method: 'POST',
            body: formData
        });
        const data = await response.json();

        if (response.ok) {
            resultsDiv.innerHTML = `
                <h3 style="color: #4cd137; margin-bottom: 20px;">${t.accepted}</h3>
                <p style="color: #b3b3b3; font-size: 0.9rem;">SubID: <span style="color: #ffcf99;">${data.subid}</span></p>
                <div class="action-card" style="margin-top:15px; padding: 15px; text-align:center;">
                    <p style="color: #ffcf99; font-size: 1.1rem; animation: pulse 2s infinite;" id="poll-status">${t.searching}</p>
                </div>
            `;
            checkScanResult(data.subid);
        } else {
            showError(data.error || t.errUnknown);
        }
    } catch (error) {
        showError(t.errNetwork);
    }
}

// --- TAYMER (Polling) ---
async function checkScanResult(subid) {
    const t = translations[currentLang];
    const pollInterval = setInterval(async () => {
        try {
            const response = await fetch(`${API_BASE}/skyscan/result/${subid}/`);
            const data = await response.json();
            const statusText = document.getElementById('poll-status');

            if (data.status === 'processing') {
                if (statusText) statusText.innerText = t.searching;
            } else if (data.status === 'success') {
                clearInterval(pollInterval);
                drawAnnotations(data.annotations);
            } else {
                clearInterval(pollInterval);
                showError(data.message || t.errProcess);
            }
        } catch (error) {
            clearInterval(pollInterval);
            showError(t.errCheck);
        }
    }, 5000);
}

// --- EKRANGA CHIZISH VA WIKIPEDIA MA'LUMOTLARINI CHIQARISH ---
function drawAnnotations(annotations) {
    const t = translations[currentLang];
    const resultsDiv = document.getElementById('analysis-results');

    let htmlContent = `
        <h3 style="color: #4cd137; margin-bottom: 20px;">${t.successResult}</h3>
        <div id="image-container" style="position: relative; display: inline-block; max-width: 100%;">
            <img src="${uploadedImageURL}" style="max-width: 100%; display: block; border-radius: 10px; box-shadow: 0 0 30px rgba(255,85,0,0.3);" />
        </div>
        <br/>
        <button onclick="resetScan()" class="action-card secondary" style="margin-top: 25px; padding: 10px 20px; display: inline-block;">${t.newImage}</button>

        <div id="detected-objects-section" style="margin-top: 30px; width: 100%; max-width: 800px; text-align: left;">
            <h4 style="color: #ffcf99; margin-bottom: 15px; font-size: 1.2rem; border-bottom: 1px solid rgba(255,255,255,0.2); padding-bottom: 8px;">Detected Objects in this Sky:</h4>
            <div id="detected-cards-container" style="display: flex; flex-direction: column; gap: 15px;"></div>
        </div>
    `;
    resultsDiv.innerHTML = htmlContent;
    const imgContainer = document.getElementById('image-container');
    const cardsContainer = document.getElementById('detected-cards-container');

    if (!annotations || annotations.length === 0) {
        resultsDiv.insertAdjacentHTML('beforeend', `<p style="color:#ff6b6b; margin-top:15px;">${t.notFound}</p>`);
        document.getElementById('detected-objects-section').style.display = 'none';
        return;
    }

    annotations.forEach(obj => {
        if (!obj.names || obj.names.length === 0) return;

        const marker = document.createElement('div');
        marker.className = 'astro-marker';
        marker.style.left = `${obj.pixelx}px`;
        marker.style.top = `${obj.pixely}px`;
        const size = obj.radius > 0 ? obj.radius * 2 : 30;
        marker.style.width = `${size}px`;
        marker.style.height = `${size}px`;
        marker.innerHTML = `<span class="marker-label">${obj.names[0]}</span>`;
        imgContainer.appendChild(marker);

        const primaryName = obj.names[0];

        let objName = primaryName;
        let objDesc = obj.wiki_description;
        let objImage = obj.wiki_image;

        // Agar Wikipediadan ma'lumot topilmasa, rasm chiqarilmaydi va toza shablon matn chiqadi
        if (!objDesc) {
            if (currentLang === 'ru') {
                objDesc = "Объект ночного неба, обнаруженный искусственным интеллектом Astrometry.";
            } else if (currentLang === 'en') {
                objDesc = "Celestial object detected by Astrometry AI.";
            } else {
                objDesc = "Astrometry AI orqali aniqlangan osmon obyekti.";
            }
        }

        const card = document.createElement('div');
        card.className = 'action-card';
        card.style.display = 'flex';
        card.style.flexDirection = 'row';
        card.style.alignItems = 'center';
        card.style.gap = '20px';
        card.style.padding = '15px';

        // SHART: Faqat Wikipedia'dan rasm topilgan bo'lsagina <img> elementi qo'shiladi va yuklanmasa yashiriladi
        let imageHtml = objImage ? `<img src="${objImage}" onerror="this.style.display='none'" style="width: 100px; height: 80px; object-fit: cover; border-radius: 8px; box-shadow: 0 4px 10px rgba(0,0,0,0.5);" />` : '';

        card.innerHTML = `
            ${imageHtml}
            <div style="flex: 1;">
                <h5 style="color: #ffcf99; font-size: 1.1rem; margin-bottom: 5px;">${objName}</h5>
                <p style="color: #b3b3b3; font-size: 0.85rem; line-height: 1.4;">${objDesc}</p>
            </div>
        `;
        cardsContainer.appendChild(card);
    });
}

// --- XATOLIK KO'RSATISH ---
function showError(msg) {
    const t = translations[currentLang];
    const resultsDiv = document.getElementById('analysis-results');
    resultsDiv.innerHTML = `
        <h3 style="color: #ff6b6b; margin-bottom: 20px;">${t.errTitle}</h3>
        <p style="color: #b3b3b3;">${msg}</p>
        <button onclick="resetScan()" class="action-card primary" style="margin-top: 15px; width: auto; padding: 10px 20px;">${t.btnRetry}</button>
    `;
}

function resetScan() {
    document.getElementById('analysis-results').style.display = 'none';
    document.querySelector('.upload-section').style.display = 'block';
    document.getElementById('imageInput').value = '';
}

// --- KATEGORIYALAR MA'LUMOTI (Aqliy tarjima) ---
async function fetchData(endpoint) {
    const t = translations[currentLang];
    const contentDiv = document.getElementById('content');
    contentDiv.innerHTML = `<p style='color:white;'>${t.loading}</p>`;

    try {
        const response = await fetch(`${API_BASE}/${endpoint}/`);
        const data = await response.json();

        if (data.length === 0) {
            contentDiv.innerHTML = `<p style='color:white;'>${t.noData}</p>`;
            return;
        }

        contentDiv.innerHTML = data.map(item => {
            // Tarjimani tekshirish
            const itemName = (currentLang !== 'uz' && dbTranslations[item.name]) ? dbTranslations[item.name][currentLang].name : item.name;
            const itemDesc = (currentLang !== 'uz' && dbTranslations[item.name]) ? dbTranslations[item.name][currentLang].desc : item.description;

            return `
            <div class="action-card">
                ${item.image_url ? `<img src="${item.image_url}" onerror="this.style.display='none'" style="width: 100%; height: 160px; object-fit: cover; border-radius: 8px; margin-bottom: 15px; box-shadow: 0 4px 10px rgba(0,0,0,0.5);">` : ''}
                <h3 style="color: #ffcf99; margin-bottom: 10px; font-size: 1.3rem;">${itemName}</h3>
                <p style="color: #b3b3b3; font-size: 0.9rem; line-height: 1.5;">${itemDesc}</p>
            </div>
            `;
        }).join('');
    } catch (error) {
        contentDiv.innerHTML = `<p style='color: #ff6b6b;'>${t.serverErr}</p>`;
    }
}
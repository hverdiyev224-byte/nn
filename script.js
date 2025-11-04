// Firebase SDK-larını import et
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { 
    getAuth, 
    signInAnonymously, 
    signInWithCustomToken, 
    onAuthStateChanged 
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { 
    getFirestore, 
    collection, 
    addDoc, 
    deleteDoc, 
    doc, 
    onSnapshot, 
    query,
    where,
    setLogLevel,
    updateDoc // YENİ: updateDoc import edildi
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

// --- Tərcümə Məlumatları ---
const translations = {
    'az': {
        'nav_home': 'Ana Səhifə',
        'nav_categories': 'Kategoriyalar',
        'nav_about': 'Haqqında',
        'nav_contact': 'Əlaqə',
        'nav_login': 'Giriş',
        'nav_register': 'Qeydiyyat',
        'latest_news': 'Son Xəbərlər',
        'loading': 'Yüklənir...',
        'loading_news': 'Xəbərlər yüklənir...',
        'loading_ads': 'Reklamlar yüklənir...',
        'currency_usd_short': 'USD: 1.70',
        'currency_eur_short': 'EUR: 1.85',
        'ads': 'Reklam',
        'cat_politics': 'Siyasət',
        'cat_sport': 'İdman',
        'cat_economy': 'İqtisadiyyat',
        'cat_tech': 'Texnologiya',
        'cat_world': 'Dünya',
        'cat_culture': 'Mədəniyyət',
        'cat_all': 'Bütün Xəbərlər',
        'about_title': 'Portalımız Haqqında',
        'about_who': 'Biz Kimik?',
        'about_who_text': 'Biz Azərbaycanda etibarlılığı və operativliyi ilə seçilən bir xəbər portalıyıq. Məqsədimiz sizi dünyada və ölkədə baş verən ən son hadisələrlə dərhal məlumatlandırmaq, cəmiyyətimiz üçün vacib olan məsələləri dərindən təhlil etmək və obyektiv informasiya axınını təmin etməkdir. Peşəkar jurnalist heyətimiz hər gün sizin üçün ən vacib xəbərləri toplayır və araşdırır.',
        'about_mission': 'Missiyamız',
        'about_mission_text': 'Missiyamız – jurnalistika etikasının ən yüksək standartlarına sadiq qalaraq, tərəfsiz, dəqiq və hərtərəfli məlumat təqdim etməkdir. Biz texnologiyanın gücündən istifadə edərək, oxucularımıza hadisələrin geniş spektrli baxış bucağını təqdim etməyə, səsləri eşidilməyənlərin səsi olmağa çalışırıq.',
        'about_values': 'Dəyərlərimiz',
        'value_objectivity': 'Obyektivlik:',
        'value_objectivity_text': 'Xəbərləri olduğu kimi, heç bir şərh və ya təhrif olmadan təqdim edirik.',
        'value_speed': 'Operativlik:',
        'value_speed_text': 'Hadisələri anbaan izləyir və ən qısa zamanda sizə çatdırırıq.',
        'value_pro': 'Peşəkarlıq:',
        'value_pro_text': 'Komandamız öz sahəsinin peşəkarlarından ibarətdir və daim inkişaf etməyə can atır.',
        'value_trust': 'Etibarlılıq:',
        'value_trust_text': 'Təqdim etdiyimiz hər bir məlumatın mənbəyini dəqiqləşdirir və yoxlayırıq.',
        'contact_title': 'Əlaqə Məlumatları',
        'contact_header': 'Bizimlə Əlaqə',
        'contact_email': 'Email:',
        'contact_phone': 'Telefon:',
        'contact_address': 'Ünvan:',
        'contact_address_text': 'Azərbaycan, Bakı şəhəri',
        'follow_us': 'Bizi izləyin:',
        'login_user': 'İstifadəçi',
        'login_admin': 'Admin',
        'form_email': 'Email',
        'form_password': 'Şifrə',
        'form_login_btn': 'Daxil Ol',
        'login_admin_error': 'Email və ya şifrə yanlışdır!',
        'form_admin_email': 'Admin Email',
        'form_admin_password': 'Admin Şifrə',
        'form_admin_login_btn': 'Admin Panelə Daxil Ol',
        'register_user': 'Qeydiyyat (İstifadəçi)',
        'form_register_btn': 'Qeydiyyatdan Keç',
        'admin_panel_title': 'Admin Panel',
        'admin_logout': 'Çıxış',
        'admin_add_news': 'Yeni Xəbər Əlavə Et',
        'form_title': 'Başlıq',
        'form_content': 'Məzmun',
        'form_category': 'Kateqoriya',
        'form_img_url': 'Şəkil URL (Video yoxdursa)',
        'form_video_url': 'Video URL (Youtube)',
        'form_save_news': 'Xəbəri Yadda Saxla',
        'form_update_news': 'Xəbəri Yenilə', // YENİ
        'admin_add_ad': 'Yeni Reklam Əlavə Et',
        'form_link_url': 'Link URL',
        'form_img_url_ad': 'Şəkil URL (Video yoxdursa)',
        'form_save_ad': 'Reklamı Yadda Saxla',
        'form_update_ad': 'Reklamı Yenilə', // YENİ
        'admin_existing_news': 'Mövcud Xəbərlər',
        'admin_existing_ads': 'Mövcud Reklamlar',
        'footer_copyright': '© 2025 Hüquqinfo.az. Bütün hüquqlar qorunur.',
        'read_more': 'Ətraflı oxu...',
        'delete': 'Sil',
        'edit': 'Düzəliş et', // YENİ
        'video': '(Video)',
        'no_news_in_category': 'kateqoriyasında xəbər yoxdur.',
        'no_news': 'Hələ heç bir xəbər yoxdur.',
        'no_ads': 'Reklam yoxdur.',
        'no_ads_placeholder': 'Sizin reklamınız burada ola bilər.',
        'firestore_index_error': '<b>Konfiqurasiya Xətası:</b> kateqoriyasını filtrləmək üçün verilənlər bazasında (Firestore) xüsusi indeks yaradılmalıdır. Zəhmət olmasa, brauzer konsoluna (F12) baxın və xəta mesajındakı linkə klikləyərək indeksi yaradın.',
        'load_error_news': 'Xəbərləri yükləmək mümkün olmadı.',
        'load_error_ads': 'Reklamları yükləmək mümkün olmadı.'
    },
    'en': {
        'nav_home': 'Home',
        'nav_categories': 'Categories',
        'nav_about': 'About',
        'nav_contact': 'Contact',
        'nav_login': 'Login',
        'nav_register': 'Register',
        'latest_news': 'Latest News',
        'loading': 'Loading...',
        'loading_news': 'Loading news...',
        'loading_ads': 'Loading ads...',
        'currency_usd_short': 'USD: 1.70',
        'currency_eur_short': 'EUR: 1.85',
        'ads': 'Advertisement',
        'cat_politics': 'Politics',
        'cat_sport': 'Sport',
        'cat_economy': 'Economy',
        'cat_tech': 'Technology',
        'cat_world': 'World',
        'cat_culture': 'Culture',
        'cat_all': 'All News',
        'about_title': 'About Our Portal',
        'about_who': 'Who We Are?',
        'about_who_text': 'We are a news portal distinguished by its reliability and speed in Azerbaijan. Our goal is to immediately inform you about the latest events in the world and the country, to deeply analyze issues important to our society, and to ensure an objective flow of information. Our professional team of journalists collects and researches the most important news for you every day.',
        'about_mission': 'Our Mission',
        'about_mission_text': 'Our mission is to provide impartial, accurate, and comprehensive information while adhering to the highest standards of journalistic ethics. We use the power of technology to provide our readers with a wide perspective of events and strive to be the voice of the voiceless.',
        'about_values': 'Our Values',
        'value_objectivity': 'Objectivity:',
        'value_objectivity_text': 'We present the news as it is, without any commentary or distortion.',
        'value_speed': 'Speed:',
        'value_speed_text': 'We follow events in real-time and deliver them to you as quickly as possible.',
        'value_pro': 'Professionalism:',
        'value_pro_text': 'Our team consists of professionals in their field and always strives for development.',
        'value_trust': 'Reliability:',
        'value_trust_text': 'We verify and check the source of every piece of information we provide.',
        'contact_title': 'Contact Information',
        'contact_header': 'Contact Us',
        'contact_email': 'Email:',
        'contact_phone': 'Phone:',
        'contact_address': 'Address:',
        'contact_address_text': 'Azerbaijan, Baku city',
        'follow_us': 'Follow us:',
        'login_user': 'User',
        'login_admin': 'Admin',
        'form_email': 'Email',
        'form_password': 'Password',
        'form_login_btn': 'Login',
        'login_admin_error': 'Incorrect email or password!',
        'form_admin_email': 'Admin Email',
        'form_admin_password': 'Admin Password',
        'form_admin_login_btn': 'Login to Admin Panel',
        'register_user': 'Register (User)',
        'form_register_btn': 'Register',
        'admin_panel_title': 'Admin Panel',
        'admin_logout': 'Logout',
        'admin_add_news': 'Add New News',
        'form_title': 'Title',
        'form_content': 'Content',
        'form_category': 'Category',
        'form_img_url': 'Image URL (if no video)',
        'form_video_url': 'Video URL (Youtube)',
        'form_save_news': 'Save News',
        'form_update_news': 'Update News', // YENİ
        'admin_add_ad': 'Add New Ad',
        'form_link_url': 'Link URL',
        'form_img_url_ad': 'Image URL (if no video)',
        'form_save_ad': 'Save Ad',
        'form_update_ad': 'Update Ad', // YENİ
        'admin_existing_news': 'Existing News',
        'admin_existing_ads': 'Existing Ads',
        'footer_copyright': '© 2025 Hüquqinfo.az. All rights reserved.',
        'read_more': 'Read more...',
        'delete': 'Delete',
        'edit': 'Edit', // YENİ
        'video': '(Video)',
        'no_news_in_category': 'No news in category.',
        'no_news': 'No news yet.',
        'no_ads': 'No ads yet.',
        'no_ads_placeholder': 'Your advertisement could be here.',
        'firestore_index_error': '<b>Configuration Error:</b> A Firestore index is required to filter by category. Please check the browser console (F12) and click the link in the error message to create the index.',
        'load_error_news': 'Failed to load news.',
        'load_error_ads': 'Failed to load ads.'
    },
    'ru': {
        'nav_home': 'Главная',
        'nav_categories': 'Категории',
        'nav_about': 'О нас',
        'nav_contact': 'Контакты',
        'nav_login': 'Вход',
        'nav_register': 'Регистрация',
        'latest_news': 'Последние новости',
        'loading': 'Загрузка...',
        'loading_news': 'Загрузка новостей...',
        'loading_ads': 'Загрузка рекламы...',
        'currency_usd_short': 'USD: 1.70',
        'currency_eur_short': 'EUR: 1.85',
        'ads': 'Реклама',
        'cat_politics': 'Политика',
        'cat_sport': 'Спорт',
        'cat_economy': 'Экономика',
        'cat_tech': 'Технологии',
        'cat_world': 'Мир',
        'cat_culture': 'Культура',
        'cat_all': 'Все новости',
        'about_title': 'О нашем портале',
        'about_who': 'Кто мы?',
        'about_who_text': 'Мы — новостной портал, отличающийся своей надежностью и оперативностью в Азербайджане. Наша цель — немедленно информировать вас о последних событиях в мире и стране, глубоко анализировать важные для нашего общества вопросы и обеспечивать объективный поток информации. Наша профессиональная команда журналистов каждый день собирает и исследует для вас самые важные новости.',
        'about_mission': 'Наша миссия',
        'about_mission_text': 'Наша миссия — предоставлять беспристрастную, точную и всестороннюю информацию, придерживаясь высочайших стандартов журналистской этики. Мы используем силу технологий, чтобы предоставить нашим читателям широкий взгляд на события и стремимся быть голосом тех, кого не слышат.',
        'about_values': 'Наши ценности',
        'value_objectivity': 'Объективность:',
        'value_objectivity_text': 'Мы подаем новости такими, какие они есть, без каких-либо комментариев или искажений.',
        'value_speed': 'Оперативность:',
        'value_speed_text': 'Мы следим за событиями в реальном времени и доставляем их вам как можно быстрее.',
        'value_pro': 'Профессионализм:',
        'value_pro_text': 'Наша команда состоит из профессионалов своего дела и всегда стремится к развитию.',
        'value_trust': 'Надежность:',
        'value_trust_text': 'Мы проверяем и уточняем источник каждой предоставляемой нами информации.',
        'contact_title': 'Контактная информация',
        'contact_header': 'Свяжитесь с нами',
        'contact_email': 'Эл. почта:',
        'contact_phone': 'Телефон:',
        'contact_address': 'Адрес:',
        'contact_address_text': 'Азербайджан, город Баку',
        'follow_us': 'Следите за нами:',
        'login_user': 'Пользователь',
        'login_admin': 'Админ',
        'form_email': 'Эл. почта',
        'form_password': 'Пароль',
        'form_login_btn': 'Войти',
        'login_admin_error': 'Неверный email или пароль!',
        'form_admin_email': 'Admin Email',
        'form_admin_password': 'Admin Пароль',
        'form_admin_login_btn': 'Войти в панель админа',
        'register_user': 'Регистрация (Пользователь)',
        'form_register_btn': 'Зарегистрироваться',
        'admin_panel_title': 'Панель админа',
        'admin_logout': 'Выход',
        'admin_add_news': 'Добавить новую новость',
        'form_title': 'Заголовок',
        'form_content': 'Содержание',
        'form_category': 'Категория',
        'form_img_url': 'URL изображения (если нет видео)',
        'form_video_url': 'URL видео (Youtube)',
        'form_save_news': 'Сохранить новость',
        'form_update_news': 'Обновить новость', // YENİ
        'admin_add_ad': 'Добавить новую рекламу',
        'form_link_url': 'URL ссылки',
        'form_img_url_ad': 'URL изображения (если нет видео)',
        'form_save_ad': 'Сохранить рекламу',
        'form_update_ad': 'Обновить рекламу', // YENİ
        'admin_existing_news': 'Существующие новости',
        'admin_existing_ads': 'Существующая реклама',
        'footer_copyright': '© 2025 Hüquqinfo.az. Все права защищены.',
        'read_more': 'Читать далее...',
        'delete': 'Удалить',
        'edit': 'Изменить', // YENİ
        'video': '(Видео)',
        'no_news_in_category': 'Нет новостей в категории.',
        'no_news': 'Новостей пока нет.',
        'no_ads': 'Рекламы пока нет.',
        'no_ads_placeholder': 'Ваша реклама могла бы быть здесь.',
        'firestore_index_error': '<b>Ошибка конфигурации:</b> Требуется индекс Firestore для фильтрации по категории. Пожалуйста, проверьте консоль браузера (F12) и перейдите по ссылке в сообщении об ошибке, чтобы создать индекс.',
        'load_error_news': 'Не удалось загрузить новости.',
        'load_error_ads': 'Не удалось загрузить рекламу.'
    }
};
let currentLang = 'az'; // Default dil

// YENİ DÜZƏLİŞ: Bütün əsas dəyişənləri yuxarıda elan et
let app, auth, db, userId, currentCategory = 'all';
let newsCollectionRef, adsCollectionRef;
// YENİ: Düzəliş (Edit) rejimi üçün
let editingNewsId = null;
let editingAdId = null;

// Firebase ayarları...
let firebaseConfig, appId, initialAuthToken;

try {
    firebaseConfig = JSON.parse(typeof __firebase_config !== 'undefined' ? __firebase_config : '{}');
    appId = typeof __app_id !== 'undefined' ? __app_id : 'default-xeber-app';
    initialAuthToken = typeof __initial_auth_token !== 'undefined' ? __initial_auth_token : null;
} catch (e) {
    console.error("Firebase konfiqurasiyasını oxumaq mümkün olmadı:", e);
    firebaseConfig = {};
}

// Bütün DOM elementləri...
const pages = document.querySelectorAll('.page');
// DÜZƏLİŞ: İndi loqo daxil olmaqla 'data-page' olan bütün 'a' teqlərini seçir
const navLinks = document.querySelectorAll('a[data-page]'); 
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

const userLoginTabBtn = document.getElementById('user-login-tab-btn');
const adminLoginTabBtn = document.getElementById('admin-login-tab-btn');
const userLoginTabContent = document.getElementById('user-login-tab-content');
const adminLoginTabContent = document.getElementById('admin-login-tab-content');

const adminLoginForm = document.getElementById('admin-login-form'); 
const adminLoginError = document.getElementById('admin-login-error');
const adminEmailInput = document.getElementById('admin-email');
const adminPassInput = document.getElementById('admin-pass');
const adminLogoutBtn = document.getElementById('admin-logout-btn');

// DÜZƏLİŞ: FORM VƏ KONTEYNER ELEMENTLƏRİ
const addNewsForm = document.getElementById('add-news-form');
const addAdForm = document.getElementById('add-ad-form'); // Yuxarı çəkildi (xətanı düzəltmək üçün)

const newsFeed = document.getElementById('news-feed');
const existingNewsList = document.getElementById('existing-news-list');
const adsSidebar = document.getElementById('ads-sidebar');
const existingAdsList = document.getElementById('existing-ads-list');

// YENİ: Form düymələri (Artıq 'addAdForm' təyin edilib)
const newsSubmitBtn = addNewsForm ? addNewsForm.querySelector('button[type="submit"]') : null;
const adSubmitBtn = addAdForm ? addAdForm.querySelector('button[type="submit"]') : null;

// YENİ: Düzəlişi Ləğv Et Düymələri
const cancelNewsEditBtn = document.getElementById('cancel-news-edit');
const cancelAdEditBtn = document.getElementById('cancel-ad-edit');


const timeElement = document.getElementById('live-time');
const dateElement = document.getElementById('live-date');
const timeElementMobile = document.getElementById('live-time-mobile'); // YENİ

// Dil dəyişənləri
const langSwitcherBtn = document.getElementById('lang-switcher-btn');
const langSwitcherMenu = document.getElementById('lang-switcher-menu');
const currentLangText = document.getElementById('current-lang-text');
const mobileLangSwitcherBtn = document.getElementById('mobile-lang-switcher-btn');
const mobileLangSwitcherMenu = document.getElementById('mobile-lang-switcher-menu');
const mobileCurrentLangText = document.getElementById('mobile-current-lang-text'); 

// YENİ: Tema dəyişənləri
const themeToggleBtn = document.getElementById('theme-toggle-btn');
const themeIconLight = document.getElementById('theme-icon-light');
const themeIconDark = document.getElementById('theme-icon-dark');
const mobileThemeToggleBtn = document.getElementById('mobile-theme-toggle-btn');
const mobileThemeIconLight = document.getElementById('mobile-theme-icon-light');
const mobileThemeIconDark = document.getElementById('mobile-theme-icon-dark');

// YENİ: Modal Elementləri
const newsModal = document.getElementById('news-modal');
const modalContentBox = document.getElementById('modal-content-box'); // Animasiya üçün
const modalTitle = document.getElementById('modal-title');
const modalMedia = document.getElementById('modal-media');
const modalContent = document.getElementById('modal-content');
const modalCloseBtn = document.getElementById('modal-close-btn');


// --- Dil Funksiyaları ---
function setLanguage(lang) {
    if (!translations[lang]) lang = 'az';
    currentLang = lang;
    document.documentElement.lang = lang;
    localStorage.setItem('lang', lang);

    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        if (translations[lang][key]) {
            // Xüsusi HTML məzmunlu elementlər üçün istisna
            const htmlKeys = ['firestore_index_error'];
            if (htmlKeys.includes(key)) {
                 element.innerHTML = translations[lang][key];
            } else {
                // 'value' atributu olan inputları yoxla (placeholder kimi)
                if (element.tagName === 'INPUT' && element.hasAttribute('placeholder')) {
                     element.placeholder = translations[lang][key];
                } else if (element.tagName === 'TEXTAREA' && element.hasAttribute('placeholder')) {
                     element.placeholder = translations[lang][key];
                }
                else {
                     // Adi mətn
                     element.innerText = translations[lang][key];
                }
            }
        }
    });
    
    // DÜZƏLİŞ: Kateqoriya 'select' menyusunu düzgün tərcümə etmək
    document.querySelectorAll('#news-category option').forEach(option => {
        const key = option.getAttribute('data-key'); // 'data-key' atributunu oxu (məs: "cat_politics")
         if (translations[lang][key]) {
            option.innerText = translations[lang][key]; // Mətni tərcümə et
         }
    });

    const langUpper = lang.toUpperCase();
    if (currentLangText) currentLangText.innerText = langUpper;
    if (mobileCurrentLangText) mobileCurrentLangText.innerText = langUpper; 
    
    // YENİ: Form düymələrinin mətnini yenilə
    resetNewsForm();
    resetAdForm();
    
    updateTimeDate(); 
    if(auth && auth.currentUser) { 
        loadNews();
        loadAds();
    }
}

// YENİ: Form düymələrini sıfırlamaq üçün funksiyalar
function resetNewsForm() {
    editingNewsId = null;
    if(addNewsForm) addNewsForm.reset();
    if(newsSubmitBtn) {
        newsSubmitBtn.innerText = translations[currentLang]['form_save_news'];
        newsSubmitBtn.classList.remove('bg-yellow-500', 'hover:bg-yellow-600');
        newsSubmitBtn.classList.add('bg-blue-600', 'hover:bg-blue-700');
    }
    if(cancelNewsEditBtn) cancelNewsEditBtn.classList.add('hidden'); // Ləğv et düyməsini gizlət
}
function resetAdForm() {
    editingAdId = null;
    if(addAdForm) addAdForm.reset();
     if(adSubmitBtn) {
        adSubmitBtn.innerText = translations[currentLang]['form_save_ad'];
        adSubmitBtn.classList.remove('bg-yellow-500', 'hover:bg-yellow-600');
        adSubmitBtn.classList.add('bg-green-600', 'hover:bg-green-700');
    }
    if(cancelAdEditBtn) cancelAdEditBtn.classList.add('hidden'); // Ləğv et düyməsini gizlət
}

function initLangSwitcher() {
    const toggleMenu = (menu) => menu.classList.toggle('hidden');
    
    if (langSwitcherBtn) {
        langSwitcherBtn.addEventListener('click', (e) => {
            e.preventDefault();
            toggleMenu(langSwitcherMenu);
        });
    }
    if (mobileLangSwitcherBtn) {
         mobileLangSwitcherBtn.addEventListener('click', (e) => {
            e.preventDefault();
            toggleMenu(mobileLangSwitcherMenu);
        });
    }

    document.querySelectorAll('#lang-switcher-menu a, #mobile-lang-switcher-menu a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const lang = link.getAttribute('data-lang');
            setLanguage(lang);
            if (langSwitcherMenu) langSwitcherMenu.classList.add('hidden');
            if (mobileLangSwitcherMenu) mobileLangSwitcherMenu.classList.add('hidden');
        });
    });

    document.addEventListener('click', (e) => {
        if (langSwitcherBtn && !langSwitcherBtn.parentElement.contains(e.target)) {
            if (langSwitcherMenu) langSwitcherMenu.classList.add('hidden');
        }
         if (mobileLangSwitcherBtn && !mobileLangSwitcherBtn.parentElement.contains(e.target)) {
            if (mobileLangSwitcherMenu) mobileLangSwitcherMenu.classList.add('hidden');
        }
    });
}

function getSavedLang() {
    return localStorage.getItem('lang') || 'az';
}

// --- Qaranlıq Rejim Məntiqi ---
function updateThemeIcons(isDark) {
    if (themeIconLight) themeIconLight.classList.toggle('hidden', isDark);
    if (themeIconDark) themeIconDark.classList.toggle('hidden', !isDark);
    if (mobileThemeIconLight) mobileThemeIconLight.classList.toggle('hidden', isDark);
    if (mobileThemeIconDark) mobileThemeIconDark.classList.toggle('hidden', !isDark);
}

function toggleTheme() {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeIcons(isDark);
}

function initTheme() {
    const isDark = document.documentElement.classList.contains('dark');
    updateThemeIcons(isDark);
    if (themeToggleBtn) themeToggleBtn.addEventListener('click', toggleTheme);
    if (mobileThemeToggleBtn) mobileThemeToggleBtn.addEventListener('click', toggleTheme);
}

// --- Firebase Başlatma ---
if (firebaseConfig && Object.keys(firebaseConfig).length > 0) {
    try {
        app = initializeApp(firebaseConfig);
        auth = getAuth(app);
        db = getFirestore(app);
        setLogLevel('Debug'); 
        console.log("Firebase uğurla başladıldı.");
        setupAuth();
    } catch (e) {
        console.error("Firebase başlatma xətası:", e);
        // alert("Firebase xətası: " + e.message); // İstifadəçi alertlərini ləğv et
    }
} else {
    console.warn("Firebase konfiqurasiyası tapılmadı.");
    // İstifadəçiyə birbaşa bildirişləri ləğv et
    // document.body.innerHTML = "<h1 style='color: red; text-align: center; margin-top: 50px;'>Sayt Konfiqurasiya Xətası</h1>";
}

async function setupAuth() {
    onAuthStateChanged(auth, (user) => {
        if (user) {
            userId = user.uid;
            console.log("Daxil olundu, User ID:", userId);
            
            const privateDataPath = `artifacts/${appId}/users/${userId}`;
            newsCollectionRef = collection(db, `${privateDataPath}/news`);
            adsCollectionRef = collection(db, `${privateDataPath}/ads`);
            console.log("Koleksiya yolları şəxsi yola təyin edildi:", privateDataPath);

            loadAllData();
        } else {
            console.log("İstifadəçi daxil olmayıb, anonim giriş cəhd edilir.");
            signIn();
        }
    });
}

async function signIn() {
    try {
        if (initialAuthToken) {
            await signInWithCustomToken(auth, initialAuthToken);
            console.log("Xüsusi token ilə daxil olundu.");
        } else {
            await signInAnonymously(auth);
            console.log("Anonim olaraq daxil olundu.");
        }
    } catch (error) {
        console.error("Giriş xətası:", error);
    }
}

// --- Səhifə Naviqasiyası ---
function showPage(pageId) {
    pages.forEach(page => {
        page.id === `page-${pageId}` ? page.classList.remove('hidden') : page.classList.add('hidden');
    });
    window.scrollTo(0, 0); 
}

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const pageId = link.getAttribute('data-page');
        showPage(pageId);
        if (mobileMenu) mobileMenu.classList.add('hidden');
    });
});

// --- Mobil Menyu Məntiqi ---
if (mobileMenuBtn) { 
    mobileMenuBtn.addEventListener('click', () => {
        if (mobileMenu) mobileMenu.classList.toggle('hidden');
    });
}

// --- Kateqoriya Filtrləmə Məntiqi ---
function setupCategoryFilters() {
    document.querySelectorAll('.category-filter-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const categoryLink = e.target.closest('a');
            if (categoryLink) {
                currentCategory = categoryLink.getAttribute('data-category');
                console.log("Kateqoriya seçildi:", currentCategory);
                loadNews(); 
                showPage('home'); 
            }
        });
    });
}
setupCategoryFilters();

// --- Giriş Səhifəsi Tab Məntiqi ---
if(userLoginTabBtn) { 
    userLoginTabBtn.addEventListener('click', () => {
        userLoginTabContent.classList.remove('hidden');
        adminLoginTabContent.classList.add('hidden');
        
        userLoginTabBtn.classList.add('text-blue-600', 'border-blue-600', 'dark:text-blue-400', 'dark:border-blue-400');
        userLoginTabBtn.classList.remove('text-gray-500', 'hover:text-gray-700', 'dark:text-gray-400', 'dark:hover:text-gray-200');
        
        adminLoginTabBtn.classList.add('text-gray-500', 'hover:text-gray-700', 'dark:text-gray-400', 'dark:hover:text-gray-200');
        adminLoginTabBtn.classList.remove('text-blue-600', 'border-blue-600', 'dark:text-blue-400', 'dark:border-blue-400');
    });
}

if(adminLoginTabBtn) {
     adminLoginTabBtn.addEventListener('click', () => {
        userLoginTabContent.classList.add('hidden');
        adminLoginTabContent.classList.remove('hidden');
        
        adminLoginTabBtn.classList.add('text-blue-600', 'border-blue-600', 'dark:text-blue-400', 'dark:border-blue-400');
        adminLoginTabBtn.classList.remove('text-gray-500', 'hover:text-gray-700', 'dark:text-gray-400', 'dark:hover:text-gray-200');
        
        userLoginTabBtn.classList.add('text-gray-500', 'hover:text-gray-700', 'dark:text-gray-400', 'dark:hover:text-gray-200');
        userLoginTabBtn.classList.remove('text-blue-600', 'border-blue-600', 'dark:text-blue-400', 'dark:border-blue-400');
    });
}

// --- Admin Giriş Məntiqi ---
if (adminLoginForm) {
    adminLoginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = adminEmailInput.value;
        const pass = adminPassInput.value;

        if (email === 'huquqinfo.az@gmail.com' && pass === 'huquqinfo2025') {
            showPage('admin-panel');
            adminLoginError.classList.add('hidden');
            adminEmailInput.value = ''; // Girişdən sonra xanaları təmizlə
            adminPassInput.value = '';
        } else {
            adminLoginError.classList.remove('hidden');
        }
    });
}

if (adminLogoutBtn) {
    adminLogoutBtn.addEventListener('click', () => {
        showPage('home'); 
        // Admin xanalarını təmizlə (əgər açıq qalıbsa)
        adminEmailInput.value = '';
        adminPassInput.value = '';
    });
}

// --- Məlumatların Yüklənməsi (Firebase) ---
function loadAllData() {
    if (!db) return;
    loadNews();
    loadAds();
}

// --- YouTube URL Çevirici ---
function getYouTubeEmbedUrl(url) {
    if (!url) return null;
    let videoId = null;
    try {
        const urlObj = new URL(url);
        if (urlObj.hostname === 'www.youtube.com' || urlObj.hostname === 'youtube.com') {
            videoId = urlObj.searchParams.get('v');
        } else if (urlObj.hostname === 'youtu.be') {
            videoId = urlObj.pathname.substring(1).split('?')[0];
        }
    } catch (e) {
        return null;
    }
    return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
}


// --- Xəbər Məntiqi ---
if (addNewsForm) {
    addNewsForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!newsCollectionRef) {
            console.error("Xəbər kolleksiyası təyin edilməyib!");
            return;
        }
        const newsData = {
            title: document.getElementById('news-title').value,
            content: document.getElementById('news-content').value,
            imageUrl: document.getElementById('news-image').value || 'https://placehold.co/600x400/eeeeee/cccccc?text=Xəbər+Şəkli',
            category: document.getElementById('news-category').value,
            videoUrl: document.getElementById('news-video').value,
            createdAt: new Date().toISOString()
        };

        try {
            if (editingNewsId) {
                // YENİLƏMƏ REJİMİ
                const newsDocRef = doc(db, newsCollectionRef.path, editingNewsId);
                await updateDoc(newsDocRef, newsData);
                console.log("Xəbər yeniləndi:", editingNewsId);
            } else {
                // ƏLAVƏ ET REJİMİ
                await addDoc(newsCollectionRef, newsData);
                console.log("Xəbər əlavə edildi.");
            }
            
        } catch (e) {
            console.error("Xəbər yadda saxlama xətası: ", e);
        } finally {
            resetNewsForm(); // Formanı və düyməni sıfırla
        }
    });
}

function loadNews() {
    if (!newsFeed || !existingNewsList || !newsCollectionRef) {
         console.warn("loadNews: Xəbər elementləri və ya kolleksiyası hələ hazır deyil.");
         return;
    }

    let newsQuery = (currentCategory === 'all') ? 
        query(newsCollectionRef) : 
        query(newsCollectionRef, where("category", "==", currentCategory));

    onSnapshot(newsQuery, (snapshot) => {
        newsFeed.innerHTML = '';
        existingNewsList.innerHTML = '';

        if (snapshot.empty) {
            const catKey = 'cat_' + currentCategory.toLowerCase();
            const catName = translations[currentLang][catKey] || currentCategory;
            const noNewsMsgKey = currentCategory === 'all' ? 'no_news' : 'no_news_in_category';
            const noNewsMsgText = translations[currentLang][noNewsMsgKey] || 'No news.';
            
            let fullMsg;
            if (currentCategory === 'all') {
                fullMsg = noNewsMsgText;
            } else {
                // Tərcümənin "kateqoriyasında xəbər yoxdur" hissəsini əlavə et
                fullMsg = `'${catName}' ${noNewsMsgText}`;
            }

            const noNewsMsg = `<p class='text-gray-500 dark:text-gray-400'>${fullMsg}</p>`;
            
            newsFeed.innerHTML = noNewsMsg;
            existingNewsList.innerHTML = noNewsMsg;
            return; 
        } 

        snapshot.docs.forEach(doc => {
            const news = doc.data();
            const newsId = doc.id;
            const embedUrl = getYouTubeEmbedUrl(news.videoUrl);

            let mediaHtml = embedUrl ? `
                <div class="w-full md:w-1/3 h-48 md:h-auto">
                    <div class="aspect-video rounded-l-xl overflow-hidden">
                        <iframe src="${embedUrl}" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                    </div>
                </div>` : `
                <img src="${news.imageUrl}" alt="${news.title}" class="w-full md:w-1/3 h-48 md:h-auto object-cover rounded-l-xl" onerror="this.src='https://placehold.co/600x400/eeeeee/cccccc?text=Xəta'">`;

            let categoryName = news.category;
            const catKey = 'cat_' + (news.category ? news.category.toLowerCase() : '');
            if (translations[currentLang][catKey]) {
                categoryName = translations[currentLang][catKey];
            }
                
            const fullContent = news.content ? news.content.replace(/\n/g, '<br>') : '';
            const titleEscaped = news.title ? news.title.replace(/"/g, '&quot;') : '';
            const contentEscaped = fullContent ? fullContent.replace(/"/g, '&quot;') : '';
            const contentShort = news.content ? news.content.substring(0, 150) : '';

            const newsCard = `
                <article class="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col md:flex-row dark:bg-gray-800 transition-shadow duration-300 hover:shadow-xl">
                    ${mediaHtml}
                    <div class="p-6 flex flex-col justify-between w-full md:w-2/3">
                        <div>
                            <span class="text-sm text-blue-600 font-semibold dark:text-blue-400">${categoryName}</span>
                            <h2 class="text-2xl font-bold mt-2 mb-2 dark:text-white">${news.title || 'Başlıqsız'}</h2>
                            <p class="text-gray-700 dark:text-gray-300">${contentShort}...</p>
                        </div>
                        <a href="#" class="read-more-link text-blue-600 hover:underline mt-4 inline-block dark:text-blue-400"
                           data-title="${titleEscaped}"
                           data-content="${contentEscaped}"
                           data-img="${news.imageUrl || ''}"
                           data-video="${news.videoUrl || ''}"
                           data-category="${categoryName}"
                        >
                            ${translations[currentLang]['read_more']}
                        </a>
                    </div>
                </article>`;
            newsFeed.innerHTML += newsCard;

            // Admin Panel Siyahısı
            const adminNewsItem = `
                <div class="flex justify-between items-center p-2 border-b dark:border-gray-700 gap-2">
                    <span class="text-sm dark:text-gray-300 flex-1 min-w-0 truncate">${news.title || 'Başlıqsız'} ${news.videoUrl ? `<span class='text-xs text-blue-400'>(${translations[currentLang]['video']})</span>` : ''}</span>
                    <div class="flex-shrink-0 space-x-2">
                        <button class="admin-action-btn admin-edit-btn" 
                            data-id="${newsId}"
                            data-title="${titleEscaped}"
                            data-content="${news.content ? news.content.replace(/"/g, '&quot;') : ''}"
                            data-category="${news.category || 'Siyasət'}"
                            data-image="${news.imageUrl || ''}"
                            data-video="${news.videoUrl || ''}">
                            <svg class="w-4 h-4 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                        </button>
                        <button class="admin-action-btn admin-delete-btn" data-id="${newsId}">
                             <svg class="w-4 h-4 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                        </button>
                    </div>
                </div>`;
            existingNewsList.innerHTML += adminNewsItem;
        });

    }, (error) => {
        console.error("Xəbərləri yükləmə xətası:", error);
        if (error.code === 'failed-precondition' && currentCategory !== 'all') {
            const catKey = 'cat_' + currentCategory.toLowerCase();
            const catName = translations[currentLang][catKey] || currentCategory;
            const errorMsg = translations[currentLang]['firestore_index_error'].replace("kateqoriyasını", `'${catName}'`);
            
            newsFeed.innerHTML = `<p class='text-red-500'>${errorMsg}</p>`;
        } else {
            newsFeed.innerHTML = `<p class='text-red-500'>${translations[currentLang]['load_error_news']}</p>`;
        }
        existingNewsList.innerHTML = `<p class='text-red-500'>${translations[currentLang]['load_error_news']}</p>`;
    });
}


        async function deleteNewsItem(id) {
            try {
                await deleteDoc(doc(db, newsCollectionRef.path, id));
            } catch (e) {
                console.error("Xəbəri silmək xətası:", e);
            }
        }

        // --- Reklam Məntiqi ---
        if (addAdForm) {
            addAdForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                if (!adsCollectionRef) {
                     console.error("Reklam kolleksiyası təyin edilməyib!");
                    return;
                }
                const adData = {
                    title: document.getElementById('ad-title').value,
                    imageUrl: document.getElementById('ad-image').value || 'https://placehold.co/300x250/eeeeee/cccccc?text=Reklam+Şəkli',
                    link: document.getElementById('ad-link').value,
                    videoUrl: document.getElementById('ad-video').value,
                    createdAt: new Date().toISOString()
                };

                try {
                    if (editingAdId) {
                        // YENİLƏMƏ REJİMİ
                        const adDocRef = doc(db, adsCollectionRef.path, editingAdId);
                        await updateDoc(adDocRef, adData);
                        console.log("Reklam yeniləndi:", editingAdId);
                    } else {
                        // ƏLAVƏ ET REJİMİ
                        await addDoc(adsCollectionRef, adData);
                        console.log("Reklam əlavə edildi.");
                    }
                } catch (e) {
                    console.error("Reklam yadda saxlama xətası: ", e);
                } finally {
                    resetAdForm(); // Formanı və düyməni sıfırla
                }
            });
        }
        
        function loadAds() {
            if (!adsSidebar || !existingAdsList || !adsCollectionRef) {
                console.warn("loadAds: Reklam elementləri və ya kolleksiyası hələ hazır deyil.");
                return;
            }

            onSnapshot(query(adsCollectionRef), (snapshot) => {
                adsSidebar.innerHTML = '';
                existingAdsList.innerHTML = '';
                
                if (snapshot.empty) {
                    const noAdsMsgSidebar = `<p class='text-gray-500 dark:text-gray-400'>${translations[currentLang]['no_ads_placeholder']}</p>`;
                    const noAdsMsgAdmin = `<p class='text-gray-500 dark:text-gray-400'>${translations[currentLang]['no_ads']}</p>`;
                    
                    adsSidebar.innerHTML = noAdsMsgSidebar;
                    existingAdsList.innerHTML = noAdsMsgAdmin;
                    return;
                }

                snapshot.docs.forEach(doc => {
                    const ad = doc.data();
                    const adId = doc.id;
                    const embedUrl = getYouTubeEmbedUrl(ad.videoUrl);

                    let adMediaHtml = embedUrl ? `
                        <div class="w-full aspect-video rounded-t-xl overflow-hidden">
                            <iframe src="${embedUrl}" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                        </div>` : `
                        <img src="${ad.imageUrl}" alt="${ad.title}" class="w-full h-auto object-cover rounded-t-xl" onerror="this.src='https://placehold.co/300x250/eeeeee/cccccc?text=Xəta'">`;
                        
                    const titleEscaped = ad.title ? ad.title.replace(/"/g, '&quot;') : '';

                    const adCard = `
                        <a href="${ad.link || '#'}" target="_blank" class="block bg-white rounded-xl shadow-lg overflow-hidden dark:bg-gray-800 transition-shadow duration-300 hover:shadow-xl">
                            ${adMediaHtml}
                            <p class="p-2 text-center text-sm text-gray-700 dark:text-gray-300">${ad.title || 'Reklam'}</p>
                        </a>`;
                    adsSidebar.innerHTML += adCard;
                    
                    // Admin Panel Siyahısı
                    const adminAdItem = `
                        <div class="flex justify-between items-center p-2 border-b dark:border-gray-700 gap-2">
                            <span class="text-sm dark:text-gray-300 flex-1 min-w-0 truncate">${ad.title || 'Başlıqsız'} ${ad.videoUrl ? `<span class='text-xs text-blue-400'>(${translations[currentLang]['video']})</span>` : ''}</span>
                            <div class="flex-shrink-0 space-x-2">
                                <button class="admin-action-btn admin-edit-btn"
                                    data-id="${adId}"
                                    data-title="${titleEscaped}"
                                    data-link="${ad.link || ''}"
                                    data-image="${ad.imageUrl || ''}"
                                    data-video="${ad.videoUrl || ''}">
                                    <svg class="w-4 h-4 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                                </button>
                                <button class="admin-action-btn admin-delete-btn" data-id="${adId}">
                                    <svg class="w-4 h-4 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                </button>
                            </div>
                        </div>`;
                    existingAdsList.innerHTML += adminAdItem;
                });

            }, (error) => {
                console.error("Reklamları yükləmə xətası:", error);
                adsSidebar.innerHTML = `<p class='text-red-500'>${translations[currentLang]['load_error_ads']}</p>`;
                existingAdsList.innerHTML = `<p class='text-red-500'>${translations[currentLang]['load_error_ads']}</p>`;
            });
        }
        
        async function deleteAdItem(id) {
            try {
                await deleteDoc(doc(db, adsCollectionRef.path, id));
            } catch (e) {
                console.error("Reklamı silmək xətası:", e);
            }
        }
        
        // YENİ: Admin Panelindəki Sil/Düzəliş et düymələri üçün mərkəzi idarəetmə
        function initAdminActionListeners() {
            if (existingNewsList) {
                existingNewsList.addEventListener('click', (e) => {
                    const deleteBtn = e.target.closest('.delete-news-btn');
                    const editBtn = e.target.closest('.edit-news-btn');
                    
                    if (deleteBtn) {
                        deleteNewsItem(deleteBtn.dataset.id);
                    } 
                    else if (editBtn) {
                        // Formanı doldur
                        document.getElementById('news-title').value = editBtn.dataset.title;
                        document.getElementById('news-content').value = editBtn.dataset.content;
                        document.getElementById('news-category').value = editBtn.dataset.category;
                        document.getElementById('news-image').value = editBtn.dataset.image;
                        document.getElementById('news-video').value = editBtn.dataset.video;
                        
                        // Redaktə rejimini təyin et
                        editingNewsId = editBtn.dataset.id;
                        
                        // Düyməni dəyiş
                        if(newsSubmitBtn) {
                            newsSubmitBtn.innerText = translations[currentLang]['form_update_news'];
                            newsSubmitBtn.classList.remove('bg-blue-600', 'hover:bg-blue-700');
                            newsSubmitBtn.classList.add('bg-yellow-500', 'hover:bg-yellow-600');
                        }
                        if(cancelNewsEditBtn) cancelNewsEditBtn.classList.remove('hidden'); // Ləğv et düyməsini göstər
                        
                        addNewsForm.scrollIntoView({ behavior: 'smooth' });
                    }
                });
            }
            
            if (existingAdsList) {
                existingAdsList.addEventListener('click', (e) => {
                    const deleteBtn = e.target.closest('.delete-ad-btn');
                    const editBtn = e.target.closest('.edit-ad-btn');
                    
                    if (deleteBtn) {
                        deleteAdItem(deleteBtn.dataset.id);
                    }
                    else if (editBtn) {
                        // Formanı doldur
                        document.getElementById('ad-title').value = editBtn.dataset.title;
                        document.getElementById('ad-link').value = editBtn.dataset.link;
                        document.getElementById('ad-image').value = editBtn.dataset.image;
                        document.getElementById('ad-video').value = editBtn.dataset.video;
                        
                        // Redaktə rejimini təyin et
                        editingAdId = editBtn.dataset.id;
                        
                        // Düyməni dəyiş
                        if(adSubmitBtn) {
                            adSubmitBtn.innerText = translations[currentLang]['form_update_ad'];
                            adSubmitBtn.classList.remove('bg-green-600', 'hover:bg-green-700');
                            adSubmitBtn.classList.add('bg-yellow-500', 'hover:bg-yellow-600');
                        }
                        if(cancelAdEditBtn) cancelAdEditBtn.classList.remove('hidden'); // Ləğv et düyməsini göstər
                        
                        addAdForm.scrollIntoView({ behavior: 'smooth' });
                    }
                });
            }
            
            // Ləğv et düymələrinə klik
            if(cancelNewsEditBtn) {
                cancelNewsEditBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    resetNewsForm();
                });
            }
            if(cancelAdEditBtn) {
                cancelAdEditBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    resetAdForm();
                });
            }
        }


        // --- YENİ: Modal Məntiqi ---
        function openNewsModal(title, content, category, imgUrl, videoUrl) {
            modalTitle.innerText = title;

            const embedUrl = getYouTubeEmbedUrl(videoUrl);
            if (embedUrl) {
                modalMedia.innerHTML = `
                    <div class="aspect-video rounded-lg overflow-hidden">
                        <iframe src="${embedUrl}" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                    </div>`;
            } else if (imgUrl && imgUrl.startsWith('https://')) {
                modalMedia.innerHTML = `
                    <img src="${imgUrl}" alt="${title}" class="w-full h-auto object-cover rounded-lg" onerror="this.style.display='none'">`;
            } else {
                modalMedia.innerHTML = ''; // Media yoxdursa boş olsun
            }

            // Kateqoriya və məzmunu göstər
            modalContent.innerHTML = `
                <p class="text-sm text-blue-600 font-semibold dark:text-blue-400">${category}</p>
                <div class="text-gray-700 dark:text-gray-300 space-y-4 leading-relaxed">${content}</div>`; // div əlavə edildi
            
            // Animasiya ilə göstər
            newsModal.classList.remove('hidden');
            setTimeout(() => {
                newsModal.classList.add('opacity-100');
                modalContentBox.classList.remove('scale-95', 'opacity-0');
                modalContentBox.classList.add('scale-100', 'opacity-100');
            }, 10); // Kiçik gecikmə
        }

        function closeNewsModal() {
            // Animasiya ilə bağla
            newsModal.classList.remove('opacity-100');
            modalContentBox.classList.add('scale-95', 'opacity-0');
            modalContentBox.classList.remove('scale-100', 'opacity-100');
            
            setTimeout(() => {
                newsModal.classList.add('hidden');
                modalMedia.innerHTML = ''; // iframe-i dayandırmaq (səsi kəsmək) üçün
                modalContent.innerHTML = '';
            }, 300); // CSS transition müddəti qədər
        }

        function initModalListeners() {
            // Event Delegation (Hadisə ötürülməsi)
            if (newsFeed) {
                newsFeed.addEventListener('click', (e) => {
                    const link = e.target.closest('.read-more-link');
                    if (link) {
                        e.preventDefault();
                        openNewsModal(
                            link.dataset.title,
                            link.dataset.content,
                            link.dataset.category,
                            link.dataset.img,
                            link.dataset.video
                        );
                    }
                });
            }

            // Modal bağlama düyməsi
            if (modalCloseBtn) {
                modalCloseBtn.addEventListener('click', closeNewsModal);
            }

            // Modal fonuna (backdrop) kliklədikdə bağlamaq
            if (newsModal) {
                newsModal.addEventListener('click', (e) => {
                    // Yalnız fon kliklənibsə (içindəki ağ qutu yox)
                    if (e.target === newsModal) {
                        closeNewsModal();
                    }
                });
            }
        }


        // --- Tarix və Vaxt Məntiqi ---
        function updateTimeDate() {
            const now = new Date();
            const langLocale = currentLang === 'az' ? 'az-AZ' : (currentLang === 'en' ? 'en-US' : 'ru-RU');
            
            const timeString = now.toLocaleTimeString(langLocale, { 
                hour: '2-digit', minute: '2-digit', second: '2-digit' 
            });
            
            if (timeElement) timeElement.innerText = timeString;
            if (timeElementMobile) timeElementMobile.innerText = timeString; // YENİ
            
            if (dateElement) {
                dateElement.innerText = now.toLocaleDateString(langLocale, { 
                    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
                });
            }
        }

        // --- Tətbiqi Başlat ---
        document.addEventListener('DOMContentLoaded', () => {
            initLangSwitcher(); // Dil dəyişdiricini aktivləşdir
            initTheme(); // Tema dəyişdiricini aktivləşdir
            initModalListeners(); // Modalı aktivləşdir
            initAdminActionListeners(); // Admin düymələrini aktivləşdir
            setLanguage(getSavedLang()); // Yaddaşdakı dili qur
            showPage('home'); // Başlanğıc səhifəsi
            
            // Vaxtı dərhal yenilə və hər saniyə təkrarlat
            updateTimeDate();
            setInterval(updateTimeDate, 1000);
        });

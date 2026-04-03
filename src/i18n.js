import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
    en: {
        translation: {
            "home": "Home",
            "shop": "Shop",
            "cart": "Cart",
            "add_to_cart": "Add to Cart",
            "checkout": "Checkout",
            "total": "Total",
            "language": "Language",
            "light_mode": "Light Mode",
            "dark_mode": "Dark Mode",
            "hero_title": "OUR PRODUCTS",
            "hero_subtitle": "Illuminate your style with our latest futuristic fashion.",
            "shop_now": "SHOP NOW",
            "price": "Price",
            "products": "Products",
            "empty_cart": "Your cart is currently empty.",
            "subtotal": "Subtotal",
            "brand": "StyleHub",
            "about": "About Us",
            "quickLinks":"Quick Links",
            "contact": "Contact",
            "followUs": "Follow Us",
            "instagram": "Instagram",
            "facebook": "Facebook",
            "twitter": "Twitter",
            "tagline": "tagline",
            "rights": "All rights reserved.",
            "missionTitle": "Our Mission",
            "missionText": "To provide modern, high-quality fashion that inspires confidence and creativity in every individual.",
            "visionTitle": "Our Vision",
            "visionText": "To become a global fashion brand recognized for innovation, sustainability, and customer satisfaction.",
            "valuesTitle": "Our Values",
            "Featured_Drops": "Featured Drops",
            "valuesText": "Creativity, Sustainability, Quality, and Customer-Centricity are the pillars of our brand."
        }
    },
    ar: {
        translation: {
            "home": "الرئيسية",
            "shop": "المتجر",
            "cart": "عربة التسوق",
            "add_to_cart": "أضف للسلة",
            "checkout": "الدفع",
            "total": "المجموع",
            "language": "اللغة",
            "light_mode": "الوضع الفاتح",
            "dark_mode": "الوضع الداكن",
            "hero_title": "منتجاتنا",
            "hero_subtitle": "أضئ أسلوبك مع أحدث أزياء المستقبل.",
            "shop_now": "تسوق الآن",
            "price": "السعر",
            "products": "المنتجات",
            "empty_cart": "عربة التسوق فارغة حالياً.",
            "subtotal": "المجموع الفرعي",
            "brand": "ستايل هب",
            "about": "حول",
            "contact": "اتصل بنا",
            "followUs": "تابعنا",
            "instagram": "انستغرام",
            "facebook": "فيسبوك",
            "twitter": "تويتر",
            "rights": "جميع الحقوق محفوظة.",
            "quickLinks":"روابط سريعة",
            "tagline": "نحن الأفضل",
            "missionTitle": "مهمتنا",
            "missionText": "توفير أزياء عصرية عالية الجودة تلهم الثقة والإبداع في كل فرد.",
            "visionTitle": "رؤيتنا",
            "visionText": "أن نصبح علامة تجارية عالمية في عالم الأزياء معروفة بالابتكار والاستدامة ورضا العملاء.",
            "valuesTitle": "قيمنا",
            "Featured_Drops": "اصداراتنا المميزة",
            "valuesText": "الإبداع، الاستدامة، الجودة، والتركيز على العملاء هي ركائز علامتنا التجارية."
        }
    }
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;

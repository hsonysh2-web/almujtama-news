
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const saved = localStorage.getItem("lang") || "ar";

i18n.use(initReactI18next).init({
  lng: saved,
  fallbackLng: "ar",
  interpolation: { escapeValue: false },
  resources: {
    ar: { translation: {
      brand:"المجتمع", editors:"تسجيل دخول المحررين", home:"الصفحة الرئيسية",
      sections:"الأقسام", urgent:"عاجل", latestNews:"أحدث الأخبار",
      headlines:"العناوين", readMore:"اقرأ المزيد", by:"بقلم", back:"رجوع"
    }},
    en: { translation: {
      brand:"Al‑Mujtama", editors:"Editors Login", home:"Home",
      sections:"Sections", urgent:"Urgent", latestNews:"Latest News",
      headlines:"Headlines", readMore:"Read more", by:"By", back:"Back"
    }}
  }
});

export default i18n;

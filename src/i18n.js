import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: { /* English translations */ } },
    hi: { translation: { /* Hindi translations */ } },
    hinglish: { translation: { /* Hinglish */ } }
  },
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false }
});

export default i18n;
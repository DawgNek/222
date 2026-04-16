import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import vi from './locales/vi.json';
import en from './locales/en.json';
import zh from './locales/zh.json';
import ru from './locales/ru.json';
import ja from './locales/ja.json';

const savedLang = localStorage.getItem('shy-lang');
const browserLang = navigator.language?.split('-')[0];
const supportedLangs = ['vi', 'en', 'zh', 'ru', 'ja'];
const defaultLang = savedLang || (supportedLangs.includes(browserLang) ? browserLang : 'vi');

i18n
  .use(initReactI18next)
  .init({
    resources: {
      vi: { translation: vi },
      en: { translation: en },
      zh: { translation: zh },
      ru: { translation: ru },
      ja: { translation: ja },
    },
    lng: defaultLang,
    fallbackLng: 'vi',
    interpolation: { escapeValue: false },
  });

export default i18n;

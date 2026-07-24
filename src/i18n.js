import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

import fr from './locales/fr/translation.json'
import en from './locales/en/translation.json'
import mg from './locales/mg/translation.json'

export const languages = {
  fr: { label: 'Français' },
  en: { label: 'English' },
  mg: { label: 'Malagasy' },
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      fr: { translation: fr },
      en: { translation: en },
      mg: { translation: mg },
    },
    fallbackLng: 'fr',
    supportedLngs: ['fr', 'en', 'mg'],
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  })

// Keep the <html lang> attribute in sync for accessibility/SEO.
i18n.on('languageChanged', (lng) => {
  document.documentElement.setAttribute('lang', lng)
})

export default i18n

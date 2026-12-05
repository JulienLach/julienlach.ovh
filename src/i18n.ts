import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import fr from './locales/fr.json';

export const SUPPORTED_LANGUAGES = ['fr', 'en'] as const;
export type Language = (typeof SUPPORTED_LANGUAGES)[number];

// Garde <html lang> synchronisé avec la langue active (accessibilité, lecteurs d'écran, SEO).
i18n.on('languageChanged', () => {
	document.documentElement.lang = i18n.resolvedLanguage ?? 'fr';
});

i18n
	.use(LanguageDetector)
	.use(initReactI18next)
	.init({
		resources: {
			fr: { translation: fr },
			en: { translation: en },
		},
		supportedLngs: SUPPORTED_LANGUAGES,
		load: 'languageOnly', // "en-US" détecté par le navigateur → "en"
		fallbackLng: 'fr',
		detection: {
			// Choix explicite de l'utilisateur d'abord, sinon langue du navigateur.
			order: ['localStorage', 'navigator'],
			caches: ['localStorage'],
		},
		interpolation: {
			escapeValue: false, // React échappe déjà le rendu
		},
	});

export default i18n;

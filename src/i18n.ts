import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import fr from './locales/fr.json';

export const SUPPORTED_LANGUAGES = ['fr', 'en'] as const;
export type Language = (typeof SUPPORTED_LANGUAGES)[number];

// Langue du HTML généré au build (scripts/prerender.js) : c'est celle que lisent les robots d'indexation.
export const PRERENDER_LANGUAGE: Language = 'fr';

// Au prérendu, le code tourne dans Node : ni document, ni localStorage, ni navigator à détecter.
const isBrowser = typeof window !== 'undefined';

// Garde <html lang> synchronisé avec la langue active (accessibilité, lecteurs d'écran, SEO).
i18n.on('languageChanged', () => {
	if (isBrowser) document.documentElement.lang = i18n.resolvedLanguage ?? 'fr';
});

if (isBrowser) i18n.use(LanguageDetector);

i18n
	.use(initReactI18next)
	.init({
		resources: {
			fr: { translation: fr },
			en: { translation: en },
		},
		lng: isBrowser ? undefined : PRERENDER_LANGUAGE,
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

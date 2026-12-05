import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGUAGES } from '../i18n';

export default function LanguageSwitch() {
	const { t, i18n } = useTranslation();

	return (
		<nav className="lang-switch" aria-label={t('header.language')}>
			{SUPPORTED_LANGUAGES.map((lng) => {
				const isActive = i18n.resolvedLanguage === lng;
				return (
					<button
						key={lng}
						type="button"
						lang={lng}
						className={isActive ? 'active' : undefined}
						aria-pressed={isActive}
						onClick={() => i18n.changeLanguage(lng)}
					>
						{lng.toUpperCase()}
					</button>
				);
			})}
		</nav>
	);
}

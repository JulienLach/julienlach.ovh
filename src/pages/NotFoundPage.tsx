import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import { SITE_TITLE } from '../consts';
import { useDocumentHead } from '../hooks/useDocumentHead';

export default function NotFoundPage() {
	const { t } = useTranslation();
	useDocumentHead(`${t('notFound.title')} - ${SITE_TITLE}`, t('notFound.title'), true);

	return (
		<>
			<Header />
			<main>
				<p>{t('notFound.message')}</p>
				<p>
					<Link to="/">{t('notFound.backHome')}</Link>
				</p>
			</main>
		</>
	);
}

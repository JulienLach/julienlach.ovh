import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import i18n, { PRERENDER_LANGUAGE } from './i18n';
import App from './App';
import './styles/global.css';

const container = document.getElementById('root')!;
const app = (
	<StrictMode>
		<BrowserRouter>
			<App />
		</BrowserRouter>
	</StrictMode>
);

// Le HTML de l'accueil est généré au build, en français (scripts/prerender.js). React le reprend tel quel
// (hydratation) seulement s'il correspond à ce qu'il va afficher : même page, même langue. Sinon (visiteur
// anglophone, URL inconnue redirigée par 404.html, serveur de dev sans prérendu), il refait le rendu complet.
const matchesPrerender =
	container.hasChildNodes() && location.pathname === '/' && i18n.resolvedLanguage === PRERENDER_LANGUAGE;

if (matchesPrerender) {
	hydrateRoot(container, app);
} else {
	createRoot(container).render(app);
}

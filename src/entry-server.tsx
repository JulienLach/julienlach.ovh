// Point d'entrée du prérendu, exécuté dans Node au build (scripts/prerender.js), jamais dans le navigateur.
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App';
import './i18n';

export function render(url: string): string {
	return renderToString(
		<StrictMode>
			<StaticRouter location={url}>
				<App />
			</StaticRouter>
		</StrictMode>,
	);
}

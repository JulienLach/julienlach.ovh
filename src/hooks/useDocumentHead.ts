import { useEffect } from 'react';

function setMeta(selector: string, attr: string, value: string) {
	const el = document.querySelector(selector);
	if (el) el.setAttribute(attr, value);
}

export function useDocumentHead(title: string, description: string, noIndex = false) {
	useEffect(() => {
		document.title = title;

		setMeta('meta[name="description"]', 'content', description);
		setMeta('meta[property="og:title"]', 'content', title);
		setMeta('meta[property="og:description"]', 'content', description);
		setMeta('meta[name="twitter:title"]', 'content', title);
		setMeta('meta[name="twitter:description"]', 'content', description);
		setMeta('meta[name="robots"]', 'content', noIndex ? 'noindex, nofollow' : 'index, follow');

		// Sans paramètres ni ancre : un lien partagé (?utm_source=...) doit pointer vers la même URL canonique.
		const url = window.location.origin + window.location.pathname;
		setMeta('meta[property="og:url"]', 'content', url);
		setMeta('link[rel="canonical"]', 'href', url);
	}, [title, description, noIndex]);
}

// Prérendu de l'accueil au build : remplace le <div id="root"> vide de dist/index.html par le HTML de la page,
// pour que les robots qui n'exécutent pas le JavaScript (robots des IA notamment) lisent tout le contenu.
// Lancé par `npm run build`, après le build client (dist/) et le build SSR (dist-ssr/).
import { readFile, rm, writeFile } from 'node:fs/promises';

const DIST = new URL('../dist/', import.meta.url);
const SSR_DIST = new URL('../dist-ssr/', import.meta.url);
const EMPTY_ROOT = '<div id="root"></div>';

const { render } = await import(new URL('entry-server.js', SSR_DIST).href);

const template = await readFile(new URL('index.html', DIST), 'utf8');
if (!template.includes(EMPTY_ROOT)) {
	throw new Error(`Prérendu impossible : ${EMPTY_ROOT} introuvable dans dist/index.html`);
}
// Fonction de remplacement : un « $ » dans le contenu ne doit pas être lu comme un motif de replace().
const html = template.replace(EMPTY_ROOT, () => `<div id="root">${render('/')}</div>`);
await writeFile(new URL('index.html', DIST), html);

await rm(SSR_DIST, { recursive: true, force: true });
console.log('Prérendu : index.html écrit dans dist/');

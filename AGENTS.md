# AGENTS.md - julienlach.ovh

Détails propres à ce projet. Les guidelines générales sont dans l'`AGENTS.md` global.

## Vue d'ensemble

Site portfolio d'une seule page (liste de projets), en français et en anglais : https://julienlach.ovh. Site statique, sans backend ni base de données : les sections API, auth et SQL du global ne s'appliquent pas.

Stack : React 19, Vite 7, TypeScript, React Router 8, `i18next`. Hébergé sur GitHub Pages.

## Organisation

- `src/data/projects.ts` et `src/data/techStack.ts` : le contenu affiché. Les images sont dans `src/assets/images/`, importées dans `projects.ts`
- `src/locales/fr.json` et `en.json` : tous les textes. Une clé ajoutée dans l'un l'est aussi dans l'autre
- `src/main.tsx` : point d'entrée du navigateur. `src/entry-server.tsx` : point d'entrée du prérendu
- `src/styles/global.css` : tous les styles

## Prérendu

`npm run build` enchaîne le typecheck, le build client, le build SSR, puis `scripts/prerender.js`, qui écrit le HTML de l'accueil dans `dist/index.html` et génère `sitemap.xml`. But : les robots qui n'exécutent pas le JavaScript lisent tout le contenu.

- Le rendu tourne aussi dans Node : pas de `window`, `document` ni `localStorage` pendant le rendu, seulement dans un `useEffect` ou derrière un test comme `isBrowser` (`src/i18n.ts`)
- La page prérendue est en français (`PRERENDER_LANGUAGE`)
- Garder `<div id="root"></div>` tel quel dans `index.html` : le script le cherche et fait échouer le build s'il ne le trouve pas

## Commandes et déploiement

- `npm run dev`, `npm run build`, `npm run preview`. Ni tests ni lint
- **Une seule branche, `main` : chaque push met le site en ligne** (`.github/workflows/deploy.yml`). Lancer `npm run build` avant de pousser

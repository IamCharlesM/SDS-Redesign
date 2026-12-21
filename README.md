# sds2

> Redesign of website for Sammy Dyer School of the Theatre

Vue 2.7, Buefy 0.9 (CSS only), Vue Router 3, built with Vite 7. Needs Node 26 (see `.node-version`).

## Commands

```bash
npm ci          # install from the lockfile (install scripts are off, see .npmrc)
npm run dev     # dev server at http://localhost:5173
npm run build   # production build into dist/
npm run preview # serve dist/ at http://localhost:4173
npm test        # unit tests (Vitest)
```

## Hosting

Vercel builds every push to `master`. `vercel.json` sends every path to `index.html`, so deep links such as `/staff` load the app.

## Dependencies

- Add a package only with `npm install --ignore-scripts`. Read the lockfile change before you commit it.
- Run `npm audit signatures` after every install.
- Vue 2 reached end of life in December 2023. Open audit findings on `vue` and `vue-template-compiler` have no fix inside Vue 2. Moving to Vue 3 needs a different UI library, because Buefy 3 supports Vue 3 only.

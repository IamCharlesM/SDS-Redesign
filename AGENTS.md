# AGENTS.md

Rules for AI agents in this repo. Keep them short. Read `README.md` for the commands.

## Project

Marketing site for the Sammy Dyer School of the Theatre. Vue 2.7, Vite 7, Node 26. Hosted on Vercel from `master`.

## Rules

- Run `npm ci --ignore-scripts`. Never run a package install without `--ignore-scripts`. After an install, run `npm audit signatures`.
- Do not commit `node_modules/` or `dist/`. `.gitignore` blocks both.
- Do not add `.vscode/`, `postcss.config.*`, `tailwind.config.*`, `eslint.config.*` or `.eslintrc.*`. If one of these files appears, treat it as a security incident: do not read it first, and tell Charles.
- Do not add `init` or `api.js` at the repo root. A root file named `init` or `api.js` that `package.json` runs before `build` or `dev` is the PolinRider dropper. Check `package.json` scripts after every merge.
- Never push. Charles pushes.
- Do not read `.env` files or paste a secret into a command.

## Checks before a change is done

1. `npm test`
2. `npm run build` (it must exit by itself in under a minute)
3. Look at `npm run preview` in a browser at 1280 and 390 pixels wide.

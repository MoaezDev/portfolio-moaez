# Muhammad Moaez Ahmad — Portfolio

A modern, production-ready personal portfolio built with **React + TypeScript + Vite**, styled with **Tailwind CSS**, and animated with **Framer Motion**.

---

## Tech stack

| Layer        | Choice                                  |
| ------------ | --------------------------------------- |
| Build        | Vite 5                                  |
| Language     | TypeScript 5 (strict mode)              |
| UI           | React 18                                |
| Styling      | Tailwind CSS 3                          |
| Animation    | Framer Motion 11                        |
| Icons        | react-icons (Feather)                   |
| Linting      | ESLint 8 + Airbnb + airbnb-typescript   |
| Formatting   | Prettier + prettier-plugin-tailwindcss  |
| Git hooks    | Husky 9 + lint-staged                   |
| Package mgr  | Yarn                                    |

---

## Quick start

```bash
# 1. Install dependencies
yarn install

# 2. Enable Husky hooks (runs once)
yarn prepare

# 3. Start the dev server (auto-opens http://localhost:3000)
yarn dev
```

> Replace the placeholder portrait at `src/assets/profile.svg` with a real photo.
> See [src/assets/README.md](src/assets/README.md) for the exact steps.
> Drop your CV PDF in `public/Moaez_Ahmad_cv.pdf` so the "Download CV" button works.

---

## Available scripts

| Script               | What it does                                   |
| -------------------- | ---------------------------------------------- |
| `yarn dev`           | Start Vite dev server with HMR                 |
| `yarn build`         | Type-check then build for production           |
| `yarn preview`       | Preview the production build locally           |
| `yarn lint`          | Run ESLint over `.ts` / `.tsx` files           |
| `yarn lint:fix`      | Auto-fix lint issues                           |
| `yarn type-check`    | Run `tsc --noEmit`                             |
| `yarn format`        | Format the codebase with Prettier              |
| `yarn format:check`  | Check formatting without writing               |

---

## Project structure

```
portfolio-moaez/
├─ public/                       # static assets (favicon, CV pdf, og-image)
├─ src/
│  ├─ assets/                    # imported images (profile photo, etc.)
│  ├─ components/
│  │  ├─ layout/                 # Header, Footer
│  │  ├─ sections/               # Hero, About, Projects, Skills, Contact
│  │  └─ ui/                     # Button, ProjectCard, SkillBadge, …
│  ├─ constants/                 # personal info, projects, skills, navigation
│  ├─ hooks/                     # useScrollSpy, useSmoothScroll, useMediaQuery
│  ├─ pages/                     # (reserved for future routes)
│  ├─ styles/
│  │  ├─ animations.ts           # Framer Motion variants
│  │  └─ index.css               # Tailwind layers + base styles
│  ├─ utils/                     # cn (classnames), scrollTo
│  ├─ App.tsx
│  └─ main.tsx
├─ .eslintrc.cjs
├─ .prettierrc
├─ .husky/
│  └─ pre-commit
├─ tailwind.config.js
├─ postcss.config.js
├─ tsconfig.json
├─ tsconfig.node.json
└─ vite.config.ts
```

---

## Absolute imports

Path aliases are configured in **both** `vite.config.ts` and `tsconfig.json`:

```ts
import Button from '@components/ui/Button';
import { PERSONAL } from '@constants/personal';
import { useScrollSpy } from '@hooks/useScrollSpy';
import { cn } from '@utils/cn';
import { fadeUp } from '@styles/animations';
```

Available aliases: `@/`, `@components/`, `@pages/`, `@hooks/`, `@utils/`, `@constants/`, `@assets/`, `@styles/`.

---

## Customizing

All copy and data lives under `src/constants/`:

- `personal.ts` — name, role, bio, stats, contact info
- `projects.ts` — project list shown in the Projects section
- `skills.ts` — skills grouped by category
- `navigation.ts` — header navigation links

Update those files and the UI updates automatically.

---

## Pre-commit hook

On every `git commit`, Husky runs `lint-staged`, which:

- Runs `eslint --fix` on staged `.ts` / `.tsx` files
- Runs `prettier --write` on staged `.ts` / `.tsx` / `.css` / `.html` / `.md` / `.json` files

If anything fails, the commit is blocked — fix the issue, restage, and commit again.

---

## Build & deploy

```bash
yarn build      # outputs to dist/
yarn preview    # serve dist/ locally
```

`dist/` is a static bundle. Deploy it to **Vercel**, **Netlify**, **Cloudflare Pages**, **GitHub Pages**, or any static host.

---

## License

MIT © Muhammad Moaez Ahmad

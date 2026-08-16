<p align="center">
  <img src="./.github/readme-assets/signal.gif" alt="Animated signal / product visual for Restaurant_kiosk" width="100%" />
</p>

<h1 align="center">Restaurant_kiosk</h1>

<p align="center"><strong>Frontend PWA for a self-service restaurant kiosk and kitchen dashboard. Built as a React + Vite single-page app with Tailwind for styling and framer-motion for animations. Uses json-server (db.json) as a local mock API and localStorage + a simple outbox pattern to support offline ordering and sync.</strong></p>

<p align="center"><code>REPO//SIGNAL</code> · <code>SIGNAL / PRODUCT</code> · <code>LOOPING README EXPERIENCE</code></p>

## Live signal

| Lens | Readout |
| --- | --- |
| Portfolio lane | **SIGNAL / PRODUCT** |
| Code surface | **32** tracked files observed |
| Primary materials | **React JSX, JavaScript, JSON, CSS** |
| Verification | **0** test-related files observed |

> A moving scan of the project surface. The animated frame above is a lightweight visual signature; the sections below remain the source of truth for implementation details.

## Motion map

`SIGNAL` → `SHAPE` → `RELEASE`

Use the animated banner as the first signal, then move into the implementation dossier. The recommended next step is to verify the documented setup command against the repository scripts before extending the project.

<details open>
<summary><strong>Open the full project dossier</strong></summary>

> Frontend PWA for a self-service restaurant kiosk and kitchen dashboard. Built as a React + Vite single-page app with Tailwind for styling and framer-motion for animations. Uses json-server (db.json) as a local mock API and localStorage + a simple outbox pattern to support offline ordering and sync.

## Overview

Displays a menu (GET /menu), allows customizing items, manages a persisted cart, places orders (POST /orders) to a mock API or saves them to a local outbox when offline, and shows a kitchen Dashboard that polls /orders and lets staff change order status (PATCH /orders/:id). Service worker / PWA plumbing is present via vite-plugin-pwa (vite.config.js + registerSW usage).

## Key capabilities

- Menu browsing with categories and animated ItemCard (src/components/Menu.jsx, ItemCard.jsx)
- Item customization modal with modifiers and quantity (src/components/ItemModal.jsx)
- Persisted cart in localStorage (rk_cart_v1) and cart outbox (rk_outbox_v1) via useCart (src/hooks/useCart.js)
- Offline-first behavior: cached menu in localStorage and outbox pattern for offline order placement
- Kitchen Dashboard polling orders and updating statuses (src/pages/Dashboard.jsx, src/components/OrderCard.jsx)
- PWA configuration (vite.config.js) with workbox runtimeCaching for menu
- Animated UX using framer-motion across multiple components

## Technology

- React 19 (JSX)
- Vite
- Tailwind CSS
- framer-motion
- axios
- json-server (mock API)
- vite-plugin-pwa
- idb (dependency present but not visibly used in provided files)

## Repository structure

The following top-level files and directories were observed in the repository:

- `.gitignore`
- `README.md`
- `db-1757422712777.json`
- `db.json`
- `eslint.config.js`
- `index.html`
- `package-lock.json`
- `package.json`
- `postcss.config.js`
- `public`
- `src`
- `tailwind.config.js`
- `vite.config.js`

## Getting started

This repository includes a `package.json`. Install dependencies with the package manager declared by the project, then use the scripts below where applicable.

```bash
npm install
npm run dev
npm run build
```

Available package scripts:
- `npm run dev` — vite
- `npm run build` — vite build
- `npm run preview` — vite preview
- `npm run start:api` — json-server --watch db.json --port 3001 --delay 600

## Configuration

Single-page React app (src/) with routes (src/App.jsx) for Kiosk and Dashboard. UI broken into components (src/components/*) and a domain hook useCart (src/hooks/useCart.js) that encapsulates cart, localStorage persistence and outbox sync. Network layer uses an axios wrapper (src/api/api.js). Mock backend lives in db.json and is run by json-server via npm script. Dashboard polls the API; Kiosk polls individual order status. PWA service worker configured in vite.config.js (VitePWA) and registered in src/main.jsx.

## Development and quality notes

- No dedicated test files were identified in the audited tree.
- No continuous-integration configuration was identified during the audit.

### Current improvement opportunities

- Add basic test coverage: create unit tests for useCart (addToCart, placeOrder offline path, syncOutbox) and components (ItemModal behaviour) — add a test runner (Jest or Vitest) and npm script (e.g., test, test:watch)
- Add lint & format scripts in package.json and a pre-commit hook (e.g., lint-staged) to run ESLint (eslint.config.js) and Prettier
- Guard service worker registration in src/main.jsx so it only runs in production and when VitePWA is available (wrap registerSW() call with feature check)
- Improve sync robustness: in src/hooks/useCart.js, attach a durable unique client-side ID to outbox items and map temporary IDs to server IDs on successful sync; add retries/backoff
- Add defensive validation before calling API (validate order payload shape and required fields in Kiosk.onPlaceOrder and useCart.placeOrder)
- Add a small README section or runtime check warning for PWA dev vs production to avoid caching localhost assets in a deployed site

## Contributing

Before submitting changes, keep the implementation aligned with the existing project structure, add or update relevant tests where the project supports them, and describe any configuration changes in the pull request.

</details>

---

<p align="center"><sub>README motion system · visual layer by RepoSignal · implementation details remain project-specific</sub></p>

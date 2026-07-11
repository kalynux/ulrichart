# Ulrich · Portfolio

A modern, animated single-page developer portfolio for **Fante Ulrich**, built with React + Vite.

## Tech

- React 18 + Vite
- CSS Modules with a centralized design-token system (`src/index.css`)
- MUI SpeedDial for quick contact actions
- `react-icons`

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build
npm run preview  # preview the production build
npm run lint     # eslint
```

## Structure

- `src/pages/main` — layout shell + glass bottom navigation
- `src/pages/home` — hero / intro
- `src/pages/project` — project showcase
- `src/pages/stack` — tech-stack skill cards
- `src/components` — shared UI (page card, floating action button)

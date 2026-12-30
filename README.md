# Nala Rehareha — Portfolio

One-page portfolio, in English, built with **React 18 + Vite + TypeScript + Tailwind CSS**.
No Next.js, no router — anchor navigation with smooth scroll.

## Scripts

```bash
npm install     # install dependencies
npm run dev     # local dev server (http://localhost:5173)
npm run build   # type-check + production build -> dist/
npm run preview # preview the production build
```

## Editing content

**All text lives in one file**: `src/locales/en.ts`. The page title and meta
description are in `index.html`.

`src/locales/fr.ts` is the former French version. It is no longer displayed and
only gives `en.ts` its shape (the `Content` type), so new keys go in both files.

To mark a project as private, set its `link: ''`. To link a project, put a URL in `link`.

## Assets

- Hero photo: `public/rehareha-garden.jpg`
- CV: `public/CV_Nala_Rehareha.pdf`, served at `/CV_Nala_Rehareha.pdf`

The Skills page is left blank for now (`soft.blank` in `src/locales/en.ts`). Its
former content is kept, unused: the texts under `tech` and `soft`, and the
`TechStack` component.

Project logos given as a slug load from the **Devicon** and **Simple Icons** CDNs
(`cdn.jsdelivr.net`); a missing icon degrades to a lettered badge.

## Deploy (Vercel / Netlify)

Build command `npm run build`, output directory `dist`. Static site, no server needed.

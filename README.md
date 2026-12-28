# Lenny's Portfolio

A responsive personal portfolio showcasing my projects and skills. Visitors can
explore project code and live sites, contact me, and download my resume.

Built with React, TypeScript, Vite, and CSS.

Live preview: https://lennysportfolio-sprint14-preview.vercel.app/

## Getting started

Install dependencies:

```sh
npm install
```

Start the development server:

```sh
npm run dev
```

## Portfolio content

Edit the files in `src/data` to update the portfolio content. The resume download
uses `public/resume.pdf`; replace that file when updating the resume.
Project screenshots are stored in `src/assets` and referenced from
`src/data/projects.ts`. Projects without an image use a text placeholder.

## Available scripts

- `npm run dev` — start the development server
- `npm run build` — type-check and build for production
- `npm run lint` — run ESLint
- `npm run preview` — preview the production build

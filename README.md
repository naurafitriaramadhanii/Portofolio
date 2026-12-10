# Naura Fitria Ramadhani — Data Science Portfolio

Personal portfolio website built with **Vite + React + Tailwind CSS**, inspired by a scrapbook & blueprint desk-mat aesthetic, featuring bilingual support (**EN / ID**), **Dark / Light mode**, live **GitHub repository sync**, search & category filters, and a Vercel-ready contact form.

## Features

- **Live GitHub Repository Sync:** Automatically fetches public repositories from `@naurafitriaramadhanii` via the GitHub REST API (`src/services/github.js`) with local caching and offline fallback (`src/data/projectsConfig.js`).
- **Bilingual Toggle (EN / ID):** Instant switching between English and Indonesian (`src/data/portfolioData.js`).
- **Light & Dark Mode:** Blueprint blue & graph paper in Light Mode; Midnight Blueprint & slate paper in Dark Mode.
- **Search & Category Filter:** Filter projects by category (`Data & Statistics`, `Algorithms & CS`, `Web & Portfolio`) or keyword.
- **Contact Postcard:** Supports [Web3Forms](https://web3forms.com/) via `VITE_WEB3FORMS_KEY` environment variable, with automatic `mailto:naurafitriaramadhanii@gmail.com` fallback.

## Adding Your Profile Photo

Place your photo inside the `public/` folder named:

```text
public/profile.jpg
```

It will automatically appear inside the yellow ID Card frame in the **About Me** section.

## Local Development

```bash
npm install
npm run dev
```

## Deploying to Vercel

1. Push this repository to `https://github.com/naurafitriaramadhanii/Portofolio`.
2. Import the repository in [Vercel](https://vercel.com/new) (Framework Preset: **Vite**).
3. *(Optional)* Add an environment variable `VITE_WEB3FORMS_KEY` in Vercel Project Settings if you want direct background form submissions to `naurafitriaramadhanii@gmail.com` without opening the visitor's email client.
4. Click **Deploy**.

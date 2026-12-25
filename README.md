# Lakshmi Enterprises Website

A responsive React + Vite multi-page website for Lakshmi Enterprises, built from the supplied logo, product catalogue and company brochure.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Routes

- `/` — Home
- `/about` — About Us
- `/products` — Products
- `/specifications` — Product Specifications
- `/quality` — Quality Assurance
- `/contact` — Contact Us

## Production checks

```bash
npm run lint
npm run build
npm run preview
```

## GitHub Pages

The Vite base path is set to `/lakmi-enterprises/`, matching the repository name.
The included workflow builds the site and deploys `docs` to GitHub Pages.

1. Push the `main` branch to GitHub.
2. In **Settings → Pages**, select **GitHub Actions** as the source.
3. Open the **Actions** tab and run the **Deploy GitHub Pages** workflow if needed.

The published site will be available at:

`https://<your-github-username>.github.io/lakmi-enterprises/`

## Vercel

1. Initialize and push the repository:

```bash
git init
git add .
git commit -m "Build Lakshmi Enterprises website"
git branch -M main
git remote add origin <your-github-repository-url>
git push -u origin main
```

2. In Vercel, import the GitHub repository.
3. Vercel detects Vite. Keep the build command `npm run build` and output directory `dist`.
4. Deploy.

The included `vercel.json` rewrites all routes to `index.html`.

## Contact form behavior

The form validates inputs and opens the visitor's email application with a prepared enquiry. It does not claim to send or store data without a backend or email service.

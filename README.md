# Visitka — Denys Muratov

Mini‑microsite for footer credit links: **“Разработано Denys Muratov”**.

## Quick start

```bash
npm i
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

Push to `main` and enable **Settings → Pages → Source: GitHub Actions**.
The workflow in `.github/workflows/deploy.yml` will build & publish `dist/`.

If this repo name is `visitka-denys-muratov`, your site will be at:
`https://<username>.github.io/visitka-denys-muratov/`

Later, to use your custom subdomain, add a `CNAME` file at the repo root and set DNS.

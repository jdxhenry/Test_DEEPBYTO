# DEEPBYTO — Business Website Redesign

A conversion-focused, light-theme static web application redesigning [deepbyto.github.io](https://deepbyto.github.io/) for clarity, accessibility (WCAG 2.2 AA), and qualified lead generation.

## Key Improvements

- **Value-First Light Visual System**: Replaced dark-only sci-fi styling with a clean light canvas (`#FFFFFF` / `#F8FAFC`), high-contrast slate typography (`Outfit` + `DM Sans` + `JetBrains Mono`), and restrained cobalt (`#1E40AF`) and Enterprise-track amber (`#B45309`) accents.
- **Problem-to-Solution Service Architecture**: All 7 DEEPBYTO service lines (`AI Services`, `Web Services`, `Software Development`, `Mobile Apps`, `Cloud & Deployment`, `Maintenance & Support`, `Cybersecurity`) feature dedicated pages explaining:
  1. What the service is
  2. Which customer problem it addresses
  3. Why that problem matters
  4. How DEEPBYTO solves it
  5. Practical client outcomes
  6. Who benefits most
  7. Service-specific consultation CTAs and verified entry pricing tiers.
- **Structured Lead Generation & Honest Static Handling**: Accessible consultation form with client-side validation (Name, Business Email, Company, Service of Interest, Requirements). Supports optional `VITE_FORM_ENDPOINT` (Formspree / Web3Forms); when no external endpoint is configured, prepares a validated, pre-formatted enquiry brief with one-click `mailto:deepbyto@gmail.com` and clipboard copy actions.
- **Verifiable Proof**: Links directly to DEEPBYTO's public GitHub repositories (`Predictor`, `NIMOTRON`, `StealthLink-PRO`, `User-Agent-Inspector`, `AI-Prompt-Engineering`, `demo-websites`), 100% client code ownership guarantee, and `DEEPBYTO for Business` engagement models.
- **GitHub Pages Ready**: Configured with relative `./` Vite asset paths, hash routing (`#/...`), branded `public/404.html`, SEO/OpenGraph/JSON-LD metadata, and `.github/workflows/deploy.yml`.

## Local Development

```bash
npm install
npm run dev
```

Build static production output into `./dist`:

```bash
npm run build
```

## Optional Automated Form Endpoint (GitHub Pages)

GitHub Pages serves static files and does not execute server-side form handlers. By default, the enquiry form prepares a validated email/clipboard brief for `deepbyto@gmail.com`.

To enable automated background form submissions without a backend server:
1. Create a form endpoint with a static form provider such as Formspree or Web3Forms.
2. In your GitHub repository, open **Settings → Secrets and variables → Actions → Variables** and add `VITE_FORM_ENDPOINT` set to your endpoint URL.
3. Re-run the GitHub Actions deployment workflow.

## Deploying to a New GitHub Repository (`jdxhenry`)

1. Create a new repository under `https://github.com/new` (for example, `deepbyto-website-redesign`).
2. Push this project to the `main` branch:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial commit: DEEPBYTO conversion-focused redesign"
   git remote add origin https://github.com/jdxhenry/deepbyto-website-redesign.git
   git push -u origin main
   ```
3. In the repository **Settings → Pages**, set **Source** to **GitHub Actions**. The workflow in `.github/workflows/deploy.yml` will build and publish the site automatically.

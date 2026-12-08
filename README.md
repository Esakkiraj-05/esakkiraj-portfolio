# Esakkiraj S — QA Engineer Portfolio

Portfolio website for **Esakkiraj S** (`QA Engineer | Manual, Automation & API Testing`), live at [https://esakkiraj-portfolio.vercel.app](https://esakkiraj-portfolio.vercel.app).

Built with **Vite, React, TypeScript, Tailwind CSS, Three.js / React Three Fiber, and Lenis**, and verified with a real **Playwright + TypeScript** test suite.

---

## Development & Build

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---

## Running the Playwright QA Suite (QA Lab)

The `/tests` directory contains a Playwright + TypeScript suite using the **Page Object Model** (`tests/pages/PortfolioPage.ts`) and **custom fixtures** (`tests/fixtures/portfolio.fixture.ts`) covering:

- Homepage smoke (`tests/specs/smoke.spec.ts`)
- Navigation & anchor links (`tests/specs/navigation.spec.ts`)
- External links integrity (`tests/specs/links.spec.ts`)
- Resume download `esakkiraj_QA_resume.pdf` with no 404 (`tests/specs/resume.spec.ts`)
- Contact form validation — positive, negative, and honeypot (`tests/specs/contact.spec.ts`)
- Responsive layout across 320px mobile, 375px mobile, and 1280px desktop (`tests/specs/responsive.spec.ts`)
- Basic accessibility checks (`tests/specs/accessibility.spec.ts`)

### 1. Install Playwright browsers (first time)

```bash
npx playwright install chromium firefox webkit
```

### 2. Build and run tests across Chromium, Firefox, and WebKit

```bash
npm run build
npx playwright test
```

Running `npx playwright test` automatically updates `src/data/qa-results.json` via `tests/reporters/qa-lab-reporter.ts` with real pass/fail statuses and execution durations from the latest run. Rebuild (`npm run build`) to reflect updated results in the QA Lab UI.

### 3. View the HTML Report

```bash
npx playwright show-report
```

---

## CI/CD (GitHub Actions)

The workflow at `.github/workflows/playwright.yml` runs automatically on every `push` and `pull_request` to `main`/`master`:
1. Builds the production app (`npm run build`)
2. Runs `npx playwright test` across Chromium, Firefox, and WebKit
3. Uploads the `playwright-html-report` artifact

Once pushed to a GitHub repository, update `qaLabGithubUrl` in `src/data/content.ts` to point directly to your repository's `/tests` folder.

---

## Updating Content & Resume

- **Profile, Experience, Skills, Projects & QA Approach:** Edit `src/data/content.ts`
- **Profile Photo:** Replace `public/photo.jpg`
- **Resume PDF:** Replace `public/esakkiraj_QA_resume.pdf`

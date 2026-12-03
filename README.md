# Kasa

Front-end redesign of Kasa, a holiday rental platform between individuals, built with Next.js (App Router) and connected to the existing Express.js API.

## Repository layout

```
backend/    Express.js + SQLite API provided by Kasa (documented with OpenAPI)
frontend/   Next.js application
  app/          routes, layouts and pages (App Router)
  components/   reusable React components
  lib/          helpers shared across the app (API calls, utilities)
  public/       static files
```

## Requirements

- Node.js 20 or later
- npm

## Getting started

Start the API first, then the front-end, each in its own terminal.

### Back-end (port 3000)

```bash
cd backend
npm install
npm start
```

The API runs on http://localhost:3000 and its documentation is available at http://localhost:3000/docs.html.

### Front-end (port 3001)

```bash
cd frontend
npm install
npm run dev
```

The application runs on http://localhost:3001.

### Environment variables

Copy `frontend/.env.example` to `frontend/.env.local` to change the defaults:

| Variable               | Default                 | Used for                                                     |
| ---------------------- | ----------------------- | ------------------------------------------------------------ |
| `NEXT_PUBLIC_API_URL`  | `http://localhost:3000` | URL of the Express API                                       |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3001` | Public URL of the site (sitemap, canonical URLs, structured data) |

### Production build

```bash
cd frontend
npm run build
npm start
```

**The API must be running during `npm run build`**: the home page, the about page and every property page are prerendered at build time with the API data. The data is then refreshed in the background every minute (`"use cache"` + `cacheLife("minutes")` in `lib/api.ts`).

## SEO and performance

- `/sitemap.xml` lists the home page, the about page and every property page; `/robots.txt` points to it.
- Structured data uses the schema.org vocabulary in JSON-LD (`lib/structured-data.ts`): `Organization` and `WebSite` on every page, `ItemList` on the home page, `Product` (with its `Offer`) and `BreadcrumbList` on each property page. Check them with the [Rich Results Test](https://search.google.com/test/rich-results) (paste the page source with the "Code" tab) or the [Schema Markup Validator](https://validator.schema.org/).
- Every page has a title, a description and a canonical URL.
- Images go through `next/image` (AVIF/WebP, responsive sizes, lazy loading below the fold).
- Lighthouse on the production build: 100 in all four categories on desktop; on mobile, 95–97 in Performance and 100 in Accessibility, Best Practices and SEO.

## Accessibility (WCAG 2.1 AA)

- Semantic landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page and no skipped heading level.
- "Aller au contenu" skip link, visible focus ring on every interactive element, logical tab order.
- Mobile menu built on a native modal `<dialog>`: focus kept inside, Escape closes it, focus goes back to the burger button.
- Carousel usable with the keyboard (buttons and ← → keys), current picture announced to screen readers (`aria-live`).
- Toggle buttons expose their state (`aria-pressed` on the heart, `aria-expanded` on the collapses and the burger).
- Decorative images have an empty `alt`; informative ones are described. Text in English is marked with `lang="en"`.
- Animations are disabled when the system asks for reduced motion.
- Colour contrast of the mockup palette meets AA (smallest ratio: 6.7:1, grey text on light grey labels).
- Checked with Lighthouse (100 on every page), axe-core (WCAG 2.1 A/AA + best practices) and HTML_CodeSniffer (WCAG2AA, the engine behind AChecker-like tools): no error on desktop and mobile, including the open mobile menu, a closed collapse and the empty favorites page. No horizontal scroll at 320px wide.

## Scripts (front-end)

| Command         | Description                         |
| --------------- | ----------------------------------- |
| `npm run dev`   | Start the development server        |
| `npm run build` | Build the application for production |
| `npm start`     | Serve the production build          |
| `npm run lint`  | Run ESLint                          |
| `npm test`      | Run the unit tests (Vitest) in watch mode |
| `npm test -- --run` | Run the unit tests once          |

## Unit tests

Unit tests use [Vitest](https://vitest.dev/) and [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/). Test files sit next to the component they test (`components/Carousel.test.tsx`).

> On Windows, run the tests from a path that starts with an uppercase drive letter (`C:\...`). A lowercase `c:\...` working directory makes Vitest load itself twice and fail with "Vitest failed to find the current suite".

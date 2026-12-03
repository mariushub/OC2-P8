# Kasa

Front-end redesign of Kasa, a holiday rental platform between individuals, built with Next.js (App Router) and connected to the existing Express.js API.

## Repository layout

```
backend/    Express.js + SQLite API provided by Kasa (documented with OpenAPI)
frontend/   Next.js application
  app/          routes, layouts and pages (App Router)
  components/   reusable React components (and their unit tests)
  lib/          API service, types, structured data, site URL
  public/       static files (logo, icons, images)
```

## Architecture

### Pages

| URL                  | File                             | Content                                              |
| -------------------- | -------------------------------- | ---------------------------------------------------- |
| `/`                  | `app/page.tsx`                   | Introduction, every property, "Comment ça marche ?"  |
| `/logement/[slug]`   | `app/logement/[slug]/page.tsx`   | Property details: carousel, equipments, host         |
| `/favoris`           | `app/favoris/page.tsx`           | Properties added to the favorites                    |
| `/a-propos`          | `app/a-propos/page.tsx`          | Presentation of Kasa                                 |
| `/messagerie`, `/ajouter-un-logement` | `app/.../page.tsx` | Placeholders for sprint 2 features                  |
| any other URL        | `app/not-found.tsx`              | 404 page                                             |

`app/layout.tsx` wraps every page with the header, the footer and the favorites provider.

### Data flow

1. `lib/api.ts` is the only place that calls the Express API (`getProperties`, `getProperty`, `getPropertyBySlug`). Responses are cached on the server and refreshed every hour.
2. Pages and `PropertyList` are **server components**: they call these functions on the server and send ready-made HTML, with no JavaScript for them.
3. Only the interactive parts are **client components** (`"use client"`): `MobileMenu`, `Carousel`, `Collapse`, `FavoriteButton`, `FavoriteList` and `FavoritesProvider`.
4. Favorites are shared with a React Context (`FavoritesProvider`, `useFavorites()`) and saved in `localStorage` under the key `kasa-favorites`.

### Components

| Component              | Type   | Role                                                        |
| ---------------------- | ------ | ----------------------------------------------------------- |
| `Header` / `Footer`    | server | Site header (desktop navigation) and footer                 |
| `MobileMenu`           | client | Burger button and full-screen menu (`<dialog>`)             |
| `PropertyList`         | server | Fetches every property and displays the grid                |
| `PropertyGrid`         | shared | Responsive grid of `PropertyCard` (home and favorites)      |
| `PropertyCard`         | shared | Photo, title, location, price; links to the property page   |
| `PropertyListSkeleton` | server | Placeholder cards while loading                             |
| `FavoriteButton`       | client | Heart button that adds/removes a favorite                   |
| `FavoritesProvider`    | client | Context + localStorage for the favorites                    |
| `FavoriteList`         | client | Keeps only the favorite properties                          |
| `Carousel`             | client | Property photos with arrows, thumbnails and keyboard        |
| `Collapse`             | client | Section that opens and closes ("Équipements", "Catégorie")  |
| `HostCard`             | server | Host photo, name, rating and messaging links                |
| `TagList`              | server | Grey labels (equipments, categories)                        |
| `JsonLd`               | server | schema.org structured data for search engines               |
| `ComingSoon`           | server | Content of the pages planned for sprint 2                   |

"shared" components have no directive: they are rendered on the server on the home page, and in the browser when a client component (`FavoriteList`) uses them.

## Code documentation

Every function, component, prop and type is documented with **JSDoc** comments (description, `@param`, `@returns`, `@example`). Editors such as VS Code show them on hover.

An HTML documentation site can be generated from these comments with [TypeDoc](https://typedoc.org/) (the JSDoc generator for TypeScript):

```bash
cd frontend
npm run docs
```

Then open `frontend/docs/index.html` in a browser. The generated folder is not committed.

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
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3001` | Public URL of the site (sitemap, canonical URLs, structured data). On Vercel, the production domain is used automatically when it is not set. |

### Production build

```bash
cd frontend
npm run build
npm start
```

**The API must be running during `npm run build`**: the home page, the about page and every property page are prerendered at build time with the API data. The data is then refreshed in the background every hour (`"use cache"` + `cacheLife("hours")` in `lib/api.ts`), so visitors never wait for the API, even when the free online API server is asleep.

## Deployment

The API and the front-end are deployed separately, both from this GitHub repository. Every push to `main` redeploys them.

### API on Render (free plan)

`render.yaml` describes the service (a Render Blueprint):

1. On [Render](https://dashboard.render.com), choose **New > Blueprint** and select this repository.
2. Apply: Render creates the `kasa-api` web service from the `backend/` folder and generates `JWT_SECRET`.

The free plan puts the service to sleep after 15 minutes without traffic; the first request then takes about 50 seconds. The SQLite database is recreated from `backend/data/properties.json` at each start.

### Front-end on Vercel

1. On [Vercel](https://vercel.com/new), import this repository.
2. Set **Root Directory** to `frontend` (the framework is detected as Next.js).
3. Add the environment variable `NEXT_PUBLIC_API_URL` with the URL of the Render service (e.g. `https://kasa-api.onrender.com`, without a trailing slash).
4. Deploy. The API must be awake during the build: open its URL first if it has been asleep.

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
| `npm run docs`  | Generate the code documentation in `docs/` |

## Unit tests

Unit tests use [Vitest](https://vitest.dev/) and [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/). Test files sit next to the component they test (`components/Carousel.test.tsx`).

> On Windows, run the tests from a path that starts with an uppercase drive letter (`C:\...`). A lowercase `c:\...` working directory makes Vitest load itself twice and fail with "Vitest failed to find the current suite".

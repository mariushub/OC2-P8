# Kasa

Front-end redesign of Kasa, a holiday rental platform between individuals, built with Next.js (App Router) and connected to the existing Express.js API.

## Live demo

- Website (Vercel): https://oc-2-p8-plum.vercel.app/
- API (VPS with Coolify): https://1r92mxjomipxclcfvvuuppsr.54.37.158.81.sslip.io/ (e.g. [`/api/properties`](https://1r92mxjomipxclcfvvuuppsr.54.37.158.81.sslip.io/api/properties), documentation at [`/docs.html`](https://1r92mxjomipxclcfvvuuppsr.54.37.158.81.sslip.io/docs.html))

## Repository layout

```
backend/    Express.js + SQLite API provided by Kasa (documented with OpenAPI)
frontend/   Next.js application
  app/          routes, layouts and pages (App Router)
  components/   reusable React components (and their unit tests)
  lib/          API service, types, structured data, site URL, session and login actions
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
| `/connexion`         | `app/connexion/page.tsx`         | Login form                                           |
| `/messagerie`, `/ajouter-un-logement`, `/inscription`, `/mot-de-passe-oublie` | `app/.../page.tsx` | Placeholders for the next sprints |
| any other URL        | `app/not-found.tsx`              | 404 page                                             |

`app/layout.tsx` wraps every page with the header, the footer and the favorites provider.

### Data flow

1. `lib/api.ts` is the only place that calls the Express API (`getProperties`, `getProperty`, `getPropertyBySlug`). Responses are cached on the server and refreshed every hour.
2. Pages and `PropertyList` are **server components**: they call these functions on the server and send ready-made HTML, with no JavaScript for them.
3. Only the interactive parts are **client components** (`"use client"`): `MobileMenu`, `Carousel`, `Collapse`, `FavoriteButton`, `FavoriteList`, `FavoritesProvider` and `LoginForm`.
4. Favorites are shared with a React Context (`FavoritesProvider`, `useFavorites()`) and saved in `localStorage` under the key `kasa-favorites`.
5. Login goes through a **Server Action** (`lib/auth.ts`) and the session is kept in an httpOnly cookie (see [Authentication](#authentication)).

### Components

| Component              | Type   | Role                                                        |
| ---------------------- | ------ | ----------------------------------------------------------- |
| `Header` / `Footer`    | server | Site header (desktop navigation) and footer                 |
| `MobileMenu`           | client | Burger button and full-screen menu (`<dialog>`)             |
| `AccountLink`          | server | "Connexion" link or "Déconnexion" button, from the cookie   |
| `LoginForm`            | client | Email and password form, error message                      |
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
| `ComingSoon`           | server | Content of the pages planned for the next sprints           |

"shared" components have no directive: they are rendered on the server on the home page, and in the browser when a client component (`FavoriteList`) uses them.

## Authentication

The Express API already handles accounts: `POST /auth/login` checks the email and password (hashed with scrypt) and returns a signed token (JWT, valid 7 days); protected routes expect it in an `Authorization: Bearer <token>` header. The front-end adds the login page and keeps the session:

1. `LoginForm` (client) sends the email and password to the `login` **Server Action** (`lib/auth.ts`), which runs on the Next.js server and calls the API. The password is never stored.
2. On success, the token is saved in the `kasa-token` cookie: `httpOnly` (the browser's JavaScript cannot read it, so a malicious script cannot steal it), `secure` in production (HTTPS only), `sameSite=lax`, and it expires with the token. The user is sent to the home page.
3. On failure, the form shows "Adresse email ou mot de passe incorrect." (401) or a generic message if the API cannot be reached, and keeps the email.
4. `AccountLink` (server) reads the cookie with `getSessionUser()` (`lib/session.ts`) to show "Connexion" or "Déconnexion" in the menus. "Déconnexion" calls the `logout` Server Action, which deletes the cookie.

Server Actions only accept POST requests from the site itself (Next.js checks the `Origin` header), which protects them against cross-site requests (CSRF).

Reading a cookie depends on the request, so `AccountLink` is rendered inside `<Suspense>`: pages stay prerendered (static HTML) and only this link is rendered for each request (**Partial Prerendering**).

### Creating an account

Sign-up is planned for sprint 2, so the first account is created directly with the API, for example in PowerShell:

```powershell
Invoke-RestMethod -Method Post -Uri "http://localhost:3000/auth/register" -ContentType "application/json" -Body '{"name":"Marie Dupont","email":"marie@example.com","password":"secret123"}'
```

The password needs at least 6 characters. On the Coolify deployment, accounts are lost at each redeploy of the API (see [Deployment](#deployment)).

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

**The API must be running during `npm run build`**: the home page, the about page and every property page are prerendered at build time with the API data. The data is then refreshed in the background every hour (`"use cache"` + `cacheLife("hours")` in `lib/api.ts`), so visitors never wait for the API.

## Deployment

The API and the front-end are deployed separately, both from this GitHub repository: the API on a VPS with [Coolify](https://coolify.io/), the front-end on Vercel. Deploy the API first, because the front-end build reads its data.

### API on a VPS with Coolify

`backend/Dockerfile` builds the API image: Node.js 22, production dependencies only, run by the unprivileged `node` user, with a health check on `/api/properties`.

1. In Coolify, add a new resource > **Public Repository** with the URL of this repository, branch `main`.
2. Choose the **Dockerfile** build pack, Base Directory `/backend`, port `3000`.
3. **Domains**: keep the `sslip.io` domain generated by Coolify (used for the live demo) or enter your own domain pointing to the VPS. Use `https://`: Coolify then gets a Let's Encrypt certificate.
4. **Environment Variables**: add `JWT_SECRET` with a long random value (e.g. the output of `openssl rand -hex 32`).
5. Deploy, then check that `https://<api domain>/api/properties` returns the properties.
6. Optional: enable automatic deployment (webhook or Coolify GitHub App) to redeploy the API on every push to `main`.

The SQLite database is created inside the container when it starts and filled from `backend/data/properties.json`: the properties are always there, but accounts created through the API and uploaded pictures are lost at each redeploy. The front-end only reads public data, so it is not affected.

### Front-end on Vercel

1. On [Vercel](https://vercel.com/new), import this repository.
2. Set **Root Directory** to `frontend` (the framework is detected as Next.js).
3. Add the environment variable `NEXT_PUBLIC_API_URL` with the URL of the API (e.g. `https://api.example.com`, without a trailing slash).
4. Deploy. Every push to `main` then redeploys the front-end.

## SEO and performance

- `/sitemap.xml` lists the home page, the about page and every property page; `/robots.txt` points to it.
- Structured data uses the schema.org vocabulary in JSON-LD (`lib/structured-data.ts`): `Organization` and `WebSite` on every page, `ItemList` on the home page, `Product` (with its `Offer`) and `BreadcrumbList` on each property page. Check them with the [Rich Results Test](https://search.google.com/test/rich-results) (paste the page source with the "Code" tab) or the [Schema Markup Validator](https://validator.schema.org/).
- Every page has a title, a description and a canonical URL.
- Pages are prerendered at build time; only the account link of the header is rendered for each request (Partial Prerendering, see [Authentication](#authentication)).
- Images go through `next/image` (AVIF/WebP, responsive sizes, lazy loading below the fold).
- Browser and home-screen icons come from the Kasa logo: `app/favicon.ico` (16, 32 and 48 px), `app/icon.svg` and `app/apple-icon.png` (180 px); Next.js adds the `<link>` tags.
- Lighthouse on the production build: 100 in all four categories on desktop; on mobile, 95–97 in Performance and 100 in Accessibility, Best Practices and SEO.

## Accessibility (WCAG 2.1 AA)

- Semantic landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page and no skipped heading level.
- "Aller au contenu" skip link, visible focus ring on every interactive element, logical tab order.
- Mobile menu built on a native modal `<dialog>`: focus kept inside, Escape closes it, focus goes back to the burger button. Its content is only rendered while it is open, so the page has no hidden copy of the navigation links.
- Carousel usable with the keyboard (buttons and ← → keys), current picture announced to screen readers (`aria-live`).
- Toggle buttons expose their state (`aria-pressed` on the heart, `aria-expanded` on the collapses and the burger).
- Login form: every field has a visible label and an `autocomplete` value; the error message is announced (`role="alert"`) and linked to the fields (`aria-invalid`, `aria-describedby`). Field borders use the dark grey of the palette, because the light grey of the mockup is not visible enough on white (WCAG asks for 3:1).
- Decorative images have an empty `alt`; informative ones are described. Text in English is marked with `lang="en"`.
- Animations are disabled when the system asks for reduced motion.
- Colour contrast of the mockup palette meets AA (smallest ratio: 6.7:1, grey text on light grey labels).
- Checked with Lighthouse (100 on every page), axe-core (WCAG 2.1 A/AA + best practices) and HTML_CodeSniffer (WCAG2AA, the engine behind AChecker-like tools): no error on desktop and mobile, including the open mobile menu, a closed collapse, the empty favorites page and the login form with its error message.
- Checked with [WAVE](https://wave.webaim.org/) on the live site: 0 errors and 0 contrast errors on every page. The only alert left is a "redundant link" on the 404 page, whose "Accueil" button follows the header logo (both lead home, as in the mockup). No horizontal scroll at 320px wide.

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

- `Carousel.test.tsx`: navigation, loop, keyboard, thumbnails, single picture.
- `Favorites.test.tsx`: heart button, localStorage, favorites page.
- `LoginForm.test.tsx`: fields, data sent to the Server Action (replaced by a mock), error message.

> On Windows, run the tests from a path that starts with an uppercase drive letter (`C:\...`). A lowercase `c:\...` working directory makes Vitest load itself twice and fail with "Vitest failed to find the current suite".

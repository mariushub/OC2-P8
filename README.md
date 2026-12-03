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

The front-end calls the API on http://localhost:3000 by default. To use another URL, copy `frontend/.env.example` to `frontend/.env.local` and change `NEXT_PUBLIC_API_URL`.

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

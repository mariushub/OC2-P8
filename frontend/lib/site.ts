/**
 * Public URL of the site, used to build absolute links
 * (sitemap, canonical URLs, sharing images, structured data).
 *
 * Order of priority:
 * 1. `NEXT_PUBLIC_SITE_URL` when it is set (custom domain);
 * 2. the production domain given by Vercel (`VERCEL_PROJECT_PRODUCTION_URL`);
 * 3. the local development server.
 * @module
 */

/** Production domain provided automatically by Vercel, e.g. "kasa.vercel.app". */
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Absolute URL of the site, without a trailing slash. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelDomain ? `https://${vercelDomain}` : "http://localhost:3001");

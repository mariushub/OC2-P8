/**
 * Session of the logged-in user, kept in an httpOnly cookie.
 *
 * The cookie holds the login token (JWT) returned by the API. It is set by the
 * `login` Server Action (`lib/auth.ts`) and can only be read on the server: the browser's
 * JavaScript cannot access it, so a malicious script cannot steal it.
 * @module
 */

import { cookies } from "next/headers";

/** Name of the cookie that holds the login token. */
export const SESSION_COOKIE = "kasa-token";

/** User data stored in the login token by the API. */
export type SessionUser = {
  /** User id, e.g. `13`. */
  id: number;
  /** Name shown on the site, e.g. "Marie Dupont". */
  name: string;
  /** Email address used to log in. */
  email: string | null;
  /** Role: `client` (traveller), `owner` (host) or `admin`. */
  role: "client" | "owner" | "admin";
};

/**
 * Reads the data stored in a login token (the middle part of a JWT).
 *
 * The signature is not checked here, because only the API knows the secret key:
 * the API checks it on every protected request. On the site, these data are only
 * used for display.
 *
 * @param token - Login token returned by `POST /auth/login`
 * @returns The user data and the expiry date of the token (`exp`, in seconds)
 */
export function decodeToken(token: string): SessionUser & { exp: number } {
  const payload = token.split(".")[1];
  return JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
}

/**
 * Returns the logged-in user, read from the session cookie.
 *
 * Reading a cookie depends on the request: a component that calls this function
 * must be rendered inside `<Suspense>`, so the rest of the page can still be prerendered.
 *
 * @returns The user, or `null` when the visitor is not logged in
 */
export async function getSessionUser(): Promise<SessionUser | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;

  try {
    const { id, name, email, role } = decodeToken(token);
    return { id, name, email, role };
  } catch {
    // Damaged cookie: considered as logged out
    return null;
  }
}

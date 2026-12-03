"use server";

/**
 * Server Actions for logging in and out.
 *
 * They run on the server only: the password is sent from the form to the Next.js
 * server, which forwards it to the API over HTTPS. It is never stored.
 * @module
 */

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { API_URL } from "@/lib/api";
import { SESSION_COOKIE, decodeToken } from "@/lib/session";

/** State of the login form, returned by {@link login} after each attempt. */
export type LoginState = {
  /** Error message to show, or `null` when there is none. */
  error: string | null;
  /** Email entered by the user, to fill the field again after an error. */
  email: string;
};

/** Message shown when the API cannot be reached or fails. */
const SERVER_ERROR = "La connexion est impossible pour le moment. Veuillez réessayer plus tard.";

/**
 * Logs the user in with the API (`POST /auth/login`).
 *
 * On success, the token is saved in an httpOnly cookie that expires with the token,
 * then the user is sent to the home page. Otherwise, the form shows an error message.
 *
 * @param _previousState - State of the previous attempt (required by `useActionState`, not used)
 * @param formData - Fields of the form: `email` and `password`
 * @returns The new state of the form, only when the login failed
 */
export async function login(_previousState: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Veuillez saisir votre adresse email et votre mot de passe.", email };
  }

  let response: Response;
  try {
    response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
  } catch {
    return { error: SERVER_ERROR, email };
  }

  if (response.status === 401) {
    return { error: "Adresse email ou mot de passe incorrect.", email };
  }
  if (!response.ok) {
    return { error: SERVER_ERROR, email };
  }

  const { token }: { token: string } = await response.json();

  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true, // not readable by the browser's JavaScript
    secure: process.env.NODE_ENV === "production", // only sent over HTTPS
    sameSite: "lax", // not sent with requests made by other sites
    path: "/",
    expires: new Date(decodeToken(token).exp * 1000),
  });

  redirect("/");
}

/**
 * Logs the user out by deleting the session cookie.
 * The page is then rendered again by Next.js with the new cookies.
 */
export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
}

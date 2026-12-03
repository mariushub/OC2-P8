"use client";

import { useActionState } from "react";
import Link from "next/link";
import { login, type LoginState } from "@/lib/auth";

/** State before the first attempt. */
const initialState: LoginState = { error: null, email: "" };

/** Id of the error message, linked to the fields with `aria-describedby`. */
const ERROR_ID = "connexion-erreur";

/** Classes shared by the two text fields. */
const inputClassName =
  "h-10 rounded-[4px] border border-grey-dark bg-white px-2.5 text-sm aria-invalid:border-main-red";

/**
 * Login form: email, password and links to the other account pages.
 *
 * It calls the {@link login} Server Action through `useActionState`, which gives
 * the error message of the last attempt and whether a request is in progress.
 * It also works without JavaScript (the browser then submits the form normally).
 * Client component: it shows the state of the request.
 */
export default function LoginForm() {
  const [state, formAction, isPending] = useActionState(login, initialState);
  const hasError = state.error !== null;

  return (
    <form action={formAction} className="flex w-full max-w-[360px] flex-col gap-[38px]">
      <div className="flex flex-col gap-[22px]">
        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-sm font-medium">
            Adresse email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={state.email}
            aria-invalid={hasError || undefined}
            aria-describedby={hasError ? ERROR_ID : undefined}
            className={inputClassName}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="password" className="text-sm font-medium">
            Mot de passe
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            aria-invalid={hasError || undefined}
            aria-describedby={hasError ? ERROR_ID : undefined}
            className={inputClassName}
          />
        </div>

        {/* role="alert": screen readers read the message as soon as it appears */}
        {hasError && (
          <p id={ERROR_ID} role="alert" className="text-center text-sm text-main-red">
            {state.error}
          </p>
        )}
      </div>

      <div className="flex flex-col items-center gap-[22px]">
        <button type="submit" disabled={isPending} className="button-primary w-[230px]">
          {isPending ? "Connexion…" : "Se connecter"}
        </button>

        <div className="flex flex-col gap-3 text-center text-sm text-main-red">
          <Link href="/mot-de-passe-oublie" className="hover:underline">
            Mot de passe oublié
          </Link>
          <Link href="/inscription" className="hover:underline">
            Pas encore de compte ? Inscrivez-vous
          </Link>
        </div>
      </div>
    </form>
  );
}

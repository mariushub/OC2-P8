import { Suspense } from "react";
import Link from "next/link";
import { logout } from "@/lib/auth";
import { getSessionUser } from "@/lib/session";

/** Props of {@link AccountLink}. */
export type AccountLinkProps = {
  /** Classes of the link or button, to match the menu it is placed in. */
  className?: string;
};

/** "Connexion" link, shown to visitors who are not logged in. */
function LoginLink({ className }: AccountLinkProps) {
  return (
    <Link href="/connexion" className={className}>
      Connexion
    </Link>
  );
}

/** Reads the session cookie and shows the login link or the logout button. */
async function AccountState({ className }: AccountLinkProps) {
  const user = await getSessionUser();

  if (!user) return <LoginLink className={className} />;

  return (
    <form action={logout}>
      <button type="submit" className={className}>
        Déconnexion
      </button>
    </form>
  );
}

/**
 * Account entry of the menus: "Connexion" link, or "Déconnexion" button when the
 * visitor is logged in.
 *
 * Server component. Reading the cookie depends on the request, so this part is
 * rendered inside `<Suspense>`: the rest of the page stays prerendered and the
 * login link is shown until the real state arrives (Partial Prerendering).
 *
 * @example
 * <AccountLink className="hover:font-bold" />
 */
export default function AccountLink({ className }: AccountLinkProps) {
  return (
    <Suspense fallback={<LoginLink className={className} />}>
      <AccountState className={className} />
    </Suspense>
  );
}

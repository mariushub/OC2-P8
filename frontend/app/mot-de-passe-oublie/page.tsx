import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

/** Title and description of the page, shown in the browser tab and in search results. */
export const metadata: Metadata = {
  title: "Mot de passe oublié",
  description: "Réinitialisez le mot de passe de votre compte Kasa. Fonctionnalité bientôt disponible.",
};

/**
 * Password reset page, planned for a later sprint: the API can create a reset
 * token but cannot send emails yet (linked from the login form).
 */
export default function ForgottenPasswordPage() {
  return <ComingSoon title="Mot de passe oublié" />;
}

import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

/** Title and description of the page, shown in the browser tab and in search results. */
export const metadata: Metadata = {
  title: "Inscription",
  description: "Créez votre compte Kasa. Fonctionnalité bientôt disponible.",
};

/** Sign-up page, planned for sprint 2 (linked from the login form). */
export default function SignUpPage() {
  return <ComingSoon title="Inscription" />;
}

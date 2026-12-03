import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

/** Title and description of the page, shown in the browser tab and in search results. */
export const metadata: Metadata = {
  title: "Ajouter un logement",
  description: "Proposez votre logement sur Kasa. Fonctionnalité bientôt disponible.",
};

/** Form to add a property, planned for sprint 2. */
export default function AddPropertyPage() {
  return <ComingSoon title="Ajouter un logement" />;
}

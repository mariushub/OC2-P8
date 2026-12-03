import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "Ajouter un logement",
  description: "Proposez votre logement sur Kasa. Fonctionnalité bientôt disponible.",
};

/** Form to add a property, planned for sprint 2. */
export default function AddPropertyPage() {
  return <ComingSoon title="Ajouter un logement" />;
}

import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "Messagerie",
  description: "Échangez avec les hôtes Kasa. Fonctionnalité bientôt disponible.",
};

/** Messaging page, planned for sprint 2 (needs back-end changes). */
export default function MessagingPage() {
  return <ComingSoon title="Messagerie" />;
}

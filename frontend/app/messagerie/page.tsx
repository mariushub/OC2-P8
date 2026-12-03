import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

/** Title and description of the page, shown in the browser tab and in search results. */
export const metadata: Metadata = {
  title: "Messagerie",
  description: "Échangez avec les hôtes Kasa. Fonctionnalité bientôt disponible.",
};

/** Messaging page, planned for sprint 2 (needs back-end changes). */
export default function MessagingPage() {
  return <ComingSoon title="Messagerie" />;
}

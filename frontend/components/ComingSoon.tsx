import Link from "next/link";

/** Props of {@link ComingSoon}. */
export type ComingSoonProps = {
  /** Title of the page, e.g. "Messagerie". */
  title: string;
};

/**
 * Temporary content for a page whose feature is planned in the next sprint,
 * so the navigation links do not lead to a 404 page.
 *
 * @example
 * <ComingSoon title="Messagerie" />
 */
export default function ComingSoon({ title }: ComingSoonProps) {
  return (
    <div className="flex flex-col items-center gap-6 py-10 text-center lg:py-[160px]">
      <h1 className="text-[32px] leading-[46px] font-bold text-main-red">{title}</h1>
      <p className="text-sm">
        Cette fonctionnalité arrive bientôt sur Kasa. Merci de votre patience !
      </p>
      <Link href="/#logements" className="button-primary">
        Retour aux logements
      </Link>
    </div>
  );
}

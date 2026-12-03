import Image from "next/image";

/** Site footer with the Kasa logo and the copyright. */
export default function Footer() {
  return (
    <footer className="flex items-center justify-between gap-4 border-t border-grey-light bg-white px-10 py-2">
      {/* Decorative: the name "Kasa" is already written in the copyright next to it */}
      <Image src="/logo-picto.svg" alt="" width={46} height={53} />
      {/* English text in a French page: lang="en" lets screen readers pronounce it correctly */}
      <p lang="en" className="text-xs font-medium text-grey-dark">
        © 2025 Kasa. All rights reserved
      </p>
    </footer>
  );
}

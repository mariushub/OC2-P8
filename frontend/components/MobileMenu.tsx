"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

/** Props of {@link MobileMenu}. */
export type MobileMenuProps = {
  /** Account entry ("Connexion" / "Déconnexion"), rendered on the server by the header. */
  account: React.ReactNode;
};

/**
 * Header bar for mobile and tablet: logo, burger button and full-screen navigation menu.
 *
 * The menu is a native modal `<dialog>`: while it is open, the browser keeps the
 * keyboard focus inside it, makes the rest of the page inert and closes it with Escape.
 * Its content only exists while it is open, so the page does not contain hidden
 * copies of the navigation links.
 * Client component: it needs state (open / closed) and events.
 */
export default function MobileMenu({ account }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    dialogRef.current?.close();
  }

  // Called for every way of closing (button, link, Escape): gives the focus back to the burger
  function handleClose() {
    setIsOpen(false);
    openButtonRef.current?.focus();
  }

  // Shows the dialog once React has rendered its content, then focuses the close button
  useEffect(() => {
    if (!isOpen) return;
    dialogRef.current?.showModal();
    closeButtonRef.current?.focus();
  }, [isOpen]);

  // Closes the menu if the window becomes wide enough for the desktop navigation (e.g. tablet rotation)
  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1024px)");

    function handleChange(event: MediaQueryListEvent) {
      if (event.matches) dialogRef.current?.close();
    }

    desktopQuery.addEventListener("change", handleChange);
    return () => desktopQuery.removeEventListener("change", handleChange);
  }, []);

  return (
    <div className="flex items-center justify-between p-4 lg:hidden">
      <Link href="/">
        <Image
          src="/logo-picto.svg"
          alt="Kasa - Accueil"
          width={46}
          height={53}
          loading="eager"
        />
      </Link>

      <button
        ref={openButtonRef}
        type="button"
        aria-label="Ouvrir le menu"
        aria-expanded={isOpen}
        aria-controls="menu-mobile"
        onClick={() => setIsOpen(true)}
      >
        <Image src="/icons/menu.svg" alt="" width={46} height={46} />
      </button>

      <dialog
        ref={dialogRef}
        id="menu-mobile"
        aria-label="Menu"
        onClose={handleClose}
        className="m-0 size-full max-h-none max-w-none overflow-y-auto bg-white p-4 text-black open:flex open:flex-col open:gap-10"
      >
        {isOpen && (
          <>
            <div className="flex items-center justify-between">
              {/* Decorative: the "Accueil" link just below already leads to the home page */}
              <Image src="/logo-picto.svg" alt="" width={46} height={53} />
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Fermer le menu"
                onClick={closeMenu}
              >
                <Image src="/icons/close.svg" alt="" width={46} height={46} />
              </button>
            </div>

            <nav aria-label="Menu mobile">
              <ul className="flex flex-col gap-7 text-2xl leading-[34px]">
                <li className="border-b border-grey-light pb-7">
                  <Link href="/" onClick={closeMenu}>
                    Accueil
                  </Link>
                </li>
                <li className="border-b border-grey-light pb-7">
                  <Link href="/a-propos" onClick={closeMenu}>
                    À propos
                  </Link>
                </li>
                <li className="border-b border-grey-light pb-7">
                  <Link href="/messagerie" onClick={closeMenu}>
                    Messagerie
                  </Link>
                </li>
                <li className="border-b border-grey-light pb-7">
                  <Link href="/favoris" onClick={closeMenu}>
                    Favoris
                  </Link>
                </li>
                {/* The click on the link or button inside closes the menu */}
                <li onClick={closeMenu}>{account}</li>
              </ul>
            </nav>

            <Link
              href="/ajouter-un-logement"
              onClick={closeMenu}
              className="button-primary w-fit"
            >
              Ajouter un logement
            </Link>
          </>
        )}
      </dialog>
    </div>
  );
}

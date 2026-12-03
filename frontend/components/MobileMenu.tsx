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
 * Burger button and full-screen navigation menu for mobile and tablet.
 *
 * The menu is a native modal `<dialog>`: while it is open, the browser keeps the
 * keyboard focus inside it, makes the rest of the page inert and closes it with Escape.
 * Client component: it needs state (open / closed) and events.
 */
export default function MobileMenu({ account }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  function openMenu() {
    dialogRef.current?.showModal();
    closeButtonRef.current?.focus();
    setIsOpen(true);
  }

  function closeMenu() {
    dialogRef.current?.close();
  }

  // Called for every way of closing (button, link, Escape): gives the focus back to the burger
  function handleClose() {
    setIsOpen(false);
    openButtonRef.current?.focus();
  }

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
    <>
      <button
        ref={openButtonRef}
        type="button"
        aria-label="Ouvrir le menu"
        aria-expanded={isOpen}
        aria-controls="menu-mobile"
        onClick={openMenu}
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
        <div className="flex items-center justify-between">
          <Link href="/" onClick={closeMenu}>
            <Image
              src="/logo-picto.svg"
              alt="Kasa - Accueil"
              width={46}
              height={53}
            />
          </Link>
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
      </dialog>
    </>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

/**
 * Burger button and full-screen navigation menu for mobile and tablet.
 * Client component: it needs state (open / closed) and events (click, Escape key).
 */
export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const openButtonRef = useRef<HTMLButtonElement>(null);

  // Closes the menu and gives the focus back to the burger button
  function closeMenu() {
    setIsOpen(false);
    openButtonRef.current?.focus();
  }

  // Escape key closes the menu
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        openButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <>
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

      {isOpen && (
        <div
          id="menu-mobile"
          className="fixed inset-0 z-50 flex flex-col gap-10 overflow-y-auto bg-white p-4"
        >
          <div className="flex items-center justify-between">
            <Link href="/" onClick={() => setIsOpen(false)}>
              <Image
                src="/logo-picto.svg"
                alt="Kasa - Accueil"
                width={46}
                height={53}
              />
            </Link>
            <button
              type="button"
              aria-label="Fermer le menu"
              onClick={closeMenu}
              autoFocus
            >
              <Image src="/icons/close.svg" alt="" width={46} height={46} />
            </button>
          </div>

          <nav aria-label="Menu mobile">
            <ul className="flex flex-col gap-7 text-2xl leading-[34px]">
              <li className="border-b border-grey-light pb-7">
                <Link href="/" onClick={() => setIsOpen(false)}>
                  Accueil
                </Link>
              </li>
              <li className="border-b border-grey-light pb-7">
                <Link href="/a-propos" onClick={() => setIsOpen(false)}>
                  À propos
                </Link>
              </li>
              <li className="border-b border-grey-light pb-7">
                <Link href="/messagerie" onClick={() => setIsOpen(false)}>
                  Messagerie
                </Link>
              </li>
              <li>
                <Link href="/favoris" onClick={() => setIsOpen(false)}>
                  Favoris
                </Link>
              </li>
            </ul>
          </nav>

          <Link
            href="/ajouter-un-logement"
            onClick={() => setIsOpen(false)}
            className="button-primary w-fit"
          >
            Ajouter un logement
          </Link>
        </div>
      )}
    </>
  );
}

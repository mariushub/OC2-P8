"use client"; // Error boundaries must be client components

import { useEffect } from "react";

// Shown instead of the page when something fails (e.g. the API is down)
export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div role="alert" className="flex flex-col items-center gap-6 py-20 text-center">
      <h1 className="text-2xl font-semibold">Une erreur est survenue</h1>
      <p className="text-sm text-grey-dark">
        La page n’a pas pu être chargée. Veuillez réessayer.
      </p>
      <button
        type="button"
        onClick={() => retry()}
        className="rounded-[10px] bg-main-red px-8 py-2 text-sm font-medium text-white hover:bg-dark-orange"
      >
        Réessayer
      </button>
    </div>
  );
}

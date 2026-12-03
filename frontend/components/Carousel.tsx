"use client";

import { useState } from "react";
import Image from "next/image";

/** Maximum number of thumbnails displayed next to the main picture. */
const MAX_THUMBNAILS = 4;

/** Props of {@link Carousel}. */
export type CarouselProps = {
  /** URLs of the pictures, in display order. */
  pictures: string[];
  /** Property title, used in the alternative texts. */
  title: string;
};

/**
 * Picture gallery of a property: one large picture and the following ones as thumbnails.
 *
 * - The arrows, the thumbnails and the keyboard arrows (← →) change the picture.
 * - It loops: after the last picture comes the first one, and the other way round.
 * - With a single picture, no arrows and no thumbnails are displayed.
 *
 * @example
 * <Carousel pictures={property.pictures} title={property.title} />
 */
export default function Carousel({ pictures, title }: CarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  // The fade-in only plays after a change: an invisible first picture would delay the page's LCP
  const [hasNavigated, setHasNavigated] = useState(false);
  const count = pictures.length;
  const hasNavigation = count > 1;

  if (count === 0) {
    return <div className="h-[422px] rounded-[10px] bg-grey-light lg:h-[358px]" />;
  }

  /**
   * Shows the picture at the given position, looping at both ends.
   * @param index - Wanted position, can be -1 or equal to the number of pictures
   */
  function goTo(index: number) {
    setCurrentIndex((index + count) % count);
    setHasNavigated(true);
  }

  function showPrevious() {
    goTo(currentIndex - 1);
  }

  function showNext() {
    goTo(currentIndex + 1);
  }

  function handleKeyDown(event: React.KeyboardEvent) {
    if (!hasNavigation) return;
    if (event.key === "ArrowLeft") showPrevious();
    if (event.key === "ArrowRight") showNext();
  }

  // Thumbnails show the pictures that come after the current one, looping at the end
  const thumbnailCount = Math.min(count - 1, MAX_THUMBNAILS);
  const thumbnailIndexes = Array.from(
    { length: thumbnailCount },
    (_, offset) => (currentIndex + offset + 1) % count,
  );

  return (
    <section
      aria-roledescription="carrousel"
      aria-label={`Photos de ${title}`}
      onKeyDown={handleKeyDown}
      className="flex flex-col gap-[10px] lg:flex-row"
    >
      <div
        className={`relative h-[422px] overflow-hidden rounded-[10px] bg-grey-light lg:h-[358px] ${
          hasNavigation ? "lg:w-[303px]" : "lg:w-full"
        }`}
      >
        {/* The key replays the fade-in animation each time the picture changes */}
        <Image
          key={currentIndex}
          src={pictures[currentIndex]}
          alt={`${title} - photo ${currentIndex + 1} sur ${count}`}
          fill
          preload={currentIndex === 0}
          sizes={hasNavigation ? "(min-width: 1024px) 303px, 100vw" : "(min-width: 1024px) 616px, 100vw"}
          className={`object-cover ${hasNavigated ? "motion-safe:animate-fade-in" : ""}`}
        />

        {hasNavigation && (
          <>
            <button
              type="button"
              aria-label="Photo précédente"
              onClick={showPrevious}
              className="absolute top-1/2 left-2 flex size-8 -translate-y-1/2 items-center justify-center rounded-[5px] bg-grey-light hover:bg-white"
            >
              <Image src="/icons/back.svg" alt="" width={16} height={16} />
            </button>
            <button
              type="button"
              aria-label="Photo suivante"
              onClick={showNext}
              className="absolute top-1/2 right-2 flex size-8 -translate-y-1/2 items-center justify-center rounded-[5px] bg-grey-light hover:bg-white"
            >
              <Image
                src="/icons/back.svg"
                alt=""
                width={16}
                height={16}
                className="-scale-x-100"
              />
            </button>
          </>
        )}
      </div>

      {hasNavigation && (
        <ul className="grid h-[109px] grid-cols-4 gap-2 lg:h-[358px] lg:w-[303px] lg:auto-rows-fr lg:grid-cols-2 lg:gap-[10px]">
          {thumbnailIndexes.map((pictureIndex, offset) => (
            // Keyed by position so the focus stays on the clicked thumbnail
            <li key={offset}>
              <button
                type="button"
                aria-label={`Afficher la photo ${pictureIndex + 1} sur ${count}`}
                onClick={() => goTo(pictureIndex)}
                className="relative block size-full overflow-hidden rounded-[10px] bg-grey-light"
              >
                <Image
                  src={pictures[pictureIndex]}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 147px, 25vw"
                  className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:scale-105"
                />
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Announces the current picture to screen reader users */}
      <p aria-live="polite" className="sr-only">
        Photo {currentIndex + 1} sur {count}
      </p>
    </section>
  );
}

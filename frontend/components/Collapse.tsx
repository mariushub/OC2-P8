"use client";

import { useId, useState } from "react";

/** Props of {@link Collapse}. */
export type CollapseProps = {
  /** Clickable title of the section. */
  title: string;
  /** Content shown when the section is open. */
  children: React.ReactNode;
  /** Whether the section is open on first display (open by default, as in the mockup). */
  defaultOpen?: boolean;
};

/**
 * Section whose content opens and closes when its title is clicked,
 * with a smooth height animation.
 *
 * @example
 * <Collapse title="Équipements">
 *   <TagList items={property.equipments} />
 * </Collapse>
 */
export default function Collapse({ title, children, defaultOpen = true }: CollapseProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const contentId = useId();

  return (
    <section>
      <h2>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={contentId}
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full items-center justify-between gap-4 text-left text-sm font-medium"
        >
          {title}
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`size-4 transition-transform duration-300 motion-reduce:transition-none ${
              isOpen ? "rotate-180" : ""
            }`}
          >
            <path d="M4 6l4 4 4-4" />
          </svg>
        </button>
      </h2>

      {/* Animating grid rows from 0fr to 1fr smoothly opens the content to its natural height */}
      <div
        id={contentId}
        inert={!isOpen}
        className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="pt-4">{children}</div>
        </div>
      </div>
    </section>
  );
}

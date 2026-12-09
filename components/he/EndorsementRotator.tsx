"use client";

import { useEffect, useState } from "react";
import type { HeEndorsement } from "@/data/he/endorsements";
import { EndorsementFigure } from "@/components/he/EndorsementList";

// Every endorsement takes its turn in one box, with arrows to move faster (owner, 2026-12-10).
// Each stays long enough to be read once: a base of 3.5 seconds plus a third of a second per word.
// It stops while someone points at it or tabs into it, and never moves for visitors who have
// asked their device for less motion. All of them share one grid cell, so the box keeps the
// height of the tallest and the page never jumps. One fades out before the next fades in, so two
// quotes are never legible on top of each other.
const arrow =
  "w-11 h-11 flex items-center justify-center rounded-full border border-brand-gold/50 text-brand-gold hover:bg-brand-gold hover:text-black transition cursor-pointer";

const readingTime = (e: HeEndorsement) => 3500 + e.quote.trim().split(/\s+/).length * 330;

export default function EndorsementRotator({
  items,
  translatedNote,
  label,
  nextLabel,
  prevLabel,
}: {
  items: readonly HeEndorsement[];
  translatedNote: string;
  label: string;
  nextLabel: string;
  prevLabel: string;
}) {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (held || items.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % items.length), readingTime(items[active]));
    return () => window.clearTimeout(t);
  }, [active, held, items]);

  return (
    <div
      role="group"
      aria-label={label}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="grid">
        {items.map((e, i) => (
          <div
            key={`${e.name}-${e.organization}`}
            aria-hidden={i !== active}
            className={`[grid-area:1/1] transition-opacity ${i === active ? "opacity-100 duration-500 delay-300" : "opacity-0 duration-300 pointer-events-none"}`}
          >
            <EndorsementFigure e={e} translatedNote={translatedNote} />
          </div>
        ))}
      </div>
      {/* Arrows to move faster, and where we are in the list. Hebrew reads leftwards, so "next" points left. */}
      <div className="mt-4 flex items-center justify-center gap-4">
        <button type="button" onClick={() => setActive((a) => (a - 1 + items.length) % items.length)} aria-label={prevLabel} className={arrow}>
          <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>
        <span dir="ltr" aria-hidden="true" className="min-w-[4.5rem] text-center text-sm tabular-nums text-brand-text-secondary">
          {active + 1} / {items.length}
        </span>
        <button type="button" onClick={() => setActive((a) => (a + 1) % items.length)} aria-label={nextLabel} className={arrow}>
          <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}

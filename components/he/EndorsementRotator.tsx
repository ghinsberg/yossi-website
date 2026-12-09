"use client";

import { useEffect, useState } from "react";
import type { HeEndorsement } from "@/data/he/endorsements";
import { EndorsementFigure } from "@/components/he/EndorsementList";

// Short endorsements taking turns in one box (owner, 2026-12-10).
// Each stays long enough to be read once: a base of 3.5 seconds plus a third of a second per word.
// It stops while someone points at it or tabs into it, and never moves for visitors who have
// asked their device for less motion. All of them share one grid cell, so the box keeps the
// height of the tallest and the page never jumps. One fades out before the next fades in, so two
// quotes are never legible on top of each other.
const readingTime = (e: HeEndorsement) => 3500 + e.quote.trim().split(/\s+/).length * 330;

export default function EndorsementRotator({
  items,
  translatedNote,
  label,
  dotLabel,
}: {
  items: readonly HeEndorsement[];
  translatedNote: string;
  label: string;
  /** "{n}" and "{total}" are filled in. */
  dotLabel: string;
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
      <div className="mt-4 flex justify-center gap-1">
        {items.map((e, i) => (
          <button
            key={`${e.name}-${e.organization}`}
            type="button"
            onClick={() => setActive(i)}
            aria-label={dotLabel.replace("{n}", String(i + 1)).replace("{total}", String(items.length))}
            aria-current={i === active ? "true" : undefined}
            className="group w-8 h-8 flex items-center justify-center cursor-pointer"
          >
            <span className={`block h-2 rounded-full transition-all duration-300 ${i === active ? "w-6 bg-brand-gold" : "w-2 bg-white/30 group-hover:bg-white/60"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}

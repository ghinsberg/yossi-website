"use client";

import { useState } from "react";

// One day of the meditations series: a still picture and a play button until the visitor asks for it,
// so a page of 100 videos stays light. Plays from youtube-nocookie.
export default function MeditationPlayer({ videoId, label }: { videoId: string; label: string }) {
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
        title={label}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 w-full h-full"
      />
    );
  }
  return (
    <button type="button" onClick={() => setPlaying(true)} aria-label={label} className="absolute inset-0 w-full h-full group">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`} alt="" loading="lazy" className="w-full h-full object-cover" />
      <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
        <span className="w-14 h-14 rounded-full bg-brand-gold/90 flex items-center justify-center text-brand-bg text-xl">▶</span>
      </span>
    </button>
  );
}

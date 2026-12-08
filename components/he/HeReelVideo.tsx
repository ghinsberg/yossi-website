"use client";

import { useRef, useState } from "react";

// The stage reel with one quiet play button over the cover photo (owner, 2026-12-09).
// The browser's own controls appear once it plays, so there is never a second play button on a phone.
export default function HeReelVideo({
  src,
  poster,
  label,
  buttonPosition = "top-[38%]",
}: {
  src: string;
  poster: string;
  label: string;
  /** Where the button's centre sits, top to bottom. On the stage cover that is the light above his head. */
  buttonPosition?: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const start = () => {
    setStarted(true);
    void video.current?.play();
  };

  return (
    <div className="relative rounded-2xl overflow-hidden aspect-video bg-black">
      <video
        ref={video}
        controls={started}
        playsInline
        preload="none"
        poster={poster}
        aria-label={label}
        onPlay={() => setStarted(true)}
        className="w-full h-full object-cover"
      >
        <source src={src} type="video/mp4" />
      </video>
      {started ? null : (
        <button
          type="button"
          onClick={start}
          aria-label={label}
          className="group absolute inset-0 w-full h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-gold focus-visible:-outline-offset-4"
        >
          <span
            className={`absolute left-1/2 ${buttonPosition} -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-14 h-14 md:w-[4.5rem] md:h-[4.5rem] rounded-full bg-black/35 ring-1 ring-white/50 backdrop-blur-sm transition duration-300 group-hover:bg-black/50 group-hover:ring-brand-gold group-hover:scale-105`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="w-6 h-6 md:w-7 md:h-7 translate-x-[1.5px] fill-white transition-colors duration-300 group-hover:fill-brand-gold">
              <path d="M8 5.5v13a.5.5 0 0 0 .76.43l10.5-6.5a.5.5 0 0 0 0-.86L8.76 5.07A.5.5 0 0 0 8 5.5z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}

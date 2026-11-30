"use client";

import { useRef, useState } from "react";
import HeText from "@/components/he/HeText";
import HeVideoEmbed from "@/components/he/HeVideoEmbed";
import type { HeLaw } from "@/data/he/laws";

type Labels = {
  musicLabel: string;
  playLabel: string;
  pauseLabel: string;
  videoTitle: string;
  videoCaption: string;
};

const fill = (template: string, title: string) => template.replace("{title}", title);

function PlayIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {/* Points to the start side: in right-to-left reading, "forward" is leftward. */}
      <path d="M16 5v14L5 12z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
    </svg>
  );
}

/** The nine laws, each with its score. Only one score plays at a time:
 *  starting one pauses whichever was playing. */
export default function HeLawsList({ laws, labels }: { laws: readonly HeLaw[]; labels: Labels }) {
  const [playing, setPlaying] = useState<number | null>(null);
  const audio = useRef<(HTMLAudioElement | null)[]>([]);

  function toggle(i: number) {
    const el = audio.current[i];
    if (!el) return;
    if (playing === i) {
      el.pause();
      setPlaying(null);
      return;
    }
    audio.current.forEach((other, j) => {
      if (other && j !== i) other.pause();
    });
    void el.play().catch(() => setPlaying(null));
    setPlaying(i);
  }

  return (
    <ol className="grid gap-8">
      {laws.map((law, i) => {
        const isPlaying = playing === i;
        return (
          <li
            key={law.number}
            id={`hok-${law.number}`}
            className="relative overflow-hidden rounded-2xl border border-brand-gold/20 bg-brand-surface/30 p-6 md:p-10"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute top-4 end-6 font-heading font-extrabold text-7xl md:text-8xl leading-none text-brand-gold/10"
            >
              {law.number}
            </span>
            <p className="relative text-sm font-semibold text-brand-gold">{law.label}</p>
            <h2 className="relative mt-2 text-2xl md:text-3xl font-heading font-bold text-brand-text leading-snug">
              {law.title}
            </h2>
            <blockquote className="relative mt-5 max-w-2xl border-s-2 border-brand-gold/40 ps-4 text-lg leading-relaxed text-brand-text-secondary">
              <p>
                <HeText>{law.passage}</HeText>
              </p>
            </blockquote>
            {law.videoId ? (
              <figure className="relative mt-8 max-w-2xl">
                <HeVideoEmbed youtubeId={law.videoId} title={fill(labels.videoTitle, law.title)} />
                <figcaption className="mt-3 text-sm text-brand-text-secondary">{labels.videoCaption}</figcaption>
              </figure>
            ) : null}
            <div className="relative mt-8 flex items-center gap-4">
              <button
                type="button"
                onClick={() => toggle(i)}
                aria-pressed={isPlaying}
                aria-label={fill(isPlaying ? labels.pauseLabel : labels.playLabel, law.title)}
                className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border border-brand-gold/60 text-brand-gold transition-colors hover:bg-brand-gold/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-gold"
              >
                {isPlaying ? <PauseIcon /> : <PlayIcon />}
              </button>
              <div>
                <p className="text-sm font-semibold text-brand-text">
                  <bdi lang="en">{law.musicTitle}</bdi>
                </p>
                <p className="text-xs text-brand-text-secondary">{labels.musicLabel}</p>
              </div>
              <audio
                ref={(el) => {
                  audio.current[i] = el;
                }}
                src={law.audioSrc}
                preload="none"
                onEnded={() => setPlaying((p) => (p === i ? null : p))}
                onPause={() => setPlaying((p) => (p === i ? null : p))}
              />
            </div>
          </li>
        );
      })}
    </ol>
  );
}

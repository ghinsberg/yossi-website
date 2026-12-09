"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { heChat } from "@/data/he/chat";
import { heSite } from "@/data/he/site";

type Turn = { role: "user" | "assistant"; content: string };

const AVATAR = "/images/yossi/yossi-ai-avatar.png";
const MAX_QUESTION = 400;

// The Hebrew text chat with Yossi.ai: a gold portrait button in the right-hand corner, where a Hebrew reader starts (owner, 2026-12-10), that opens a small
// written conversation. No voice (owner, 2026-12-09). Questions go to /api/he-chat.
export default function HeChat() {
  const c = heChat;
  const [open, setOpen] = useState(false);
  // On touch screens there is no cursor to hover with, so the bubble shows itself once per visit:
  // three seconds after the page loads, for four seconds (owner, 2026-12-10).
  const [peek, setPeek] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches) return;
    try {
      if (sessionStorage.getItem("he-chat-bubble")) return;
    } catch {}
    const show = window.setTimeout(() => {
      setPeek(true);
      try {
        sessionStorage.setItem("he-chat-bubble", "1");
      } catch {}
    }, 3000);
    const hide = window.setTimeout(() => setPeek(false), 7000);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, []);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [turns, busy, failed]);

  const close = () => {
    setOpen(false);
    opener.current?.focus();
  };

  const ask = async (question: string) => {
    const q = question.trim();
    if (q === "" || busy) return;
    const history = turns;
    setTurns([...history, { role: "user", content: q }]);
    setText("");
    setFailed(false);
    setBusy(true);
    try {
      const res = await fetch("/api/he-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: q, history }),
      });
      if (!res.ok) throw new Error();
      const data = (await res.json()) as { reply?: string };
      if (!data.reply) throw new Error();
      setTurns((t) => [...t, { role: "assistant", content: data.reply as string }]);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
      input.current?.focus();
    }
  };

  return (
    <>
      {/* The corner button. It sits above the phone's booking bar. */}
      <div className="fixed z-50 start-4 bottom-[5.25rem] lg:start-6 lg:bottom-6">
        <button
          ref={opener}
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? c.closeLabel : c.openLabel}
          aria-expanded={open}
          aria-controls="he-chat"
          className="peer block w-14 h-14 lg:w-16 lg:h-16 rounded-full overflow-hidden ring-2 ring-brand-gold shadow-[0_0_24px_rgb(176_138_48/0.35)] transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold cursor-pointer"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={AVATAR} alt="" className="w-full h-full object-cover" />
        </button>
        {/* A comic-style speech bubble beside the portrait, its tail pointing at the head (owner, 2026-12-10).
            Shown while the cursor is over the portrait or the keyboard is on it, never while the chat is open. */}
        {open ? null : (
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute start-full top-1/2 ms-4 -translate-y-1/2 whitespace-nowrap rounded-2xl bg-white px-4 py-2 font-heading text-base font-bold text-black shadow-lg origin-right transition peer-hover:opacity-100 peer-hover:scale-100 peer-focus-visible:opacity-100 peer-focus-visible:scale-100 ${peek ? "opacity-100 scale-100 duration-500" : "opacity-0 scale-90 duration-200"}`}
          >
            {c.bubble}
            <span className="absolute start-0 top-1/2 h-3 w-3 translate-x-1/2 -translate-y-1/2 rotate-45 bg-white" />
          </span>
        )}
      </div>

      {open ? (
        <section
          id="he-chat"
          role="dialog"
          aria-label={c.openLabel}
          onKeyDown={(e) => {
            if (e.key === "Escape") close();
          }}
          className="fixed z-50 start-4 lg:start-6 bottom-[9.5rem] lg:bottom-28 w-[min(24rem,calc(100vw-2rem))] h-[min(32rem,calc(100dvh-13rem))] flex flex-col rounded-2xl overflow-hidden bg-brand-bg border border-brand-gold/40 shadow-2xl"
        >
          <header className="flex items-center gap-3 px-4 py-3 bg-brand-surface/60 border-b border-white/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={AVATAR} alt="" className="w-10 h-10 rounded-full ring-1 ring-brand-gold object-cover" />
            <div className="min-w-0 flex-1">
              <p className="font-heading font-bold text-brand-text leading-tight">
                <bdi>{c.title}</bdi>
              </p>
              <p className="text-xs text-brand-text-secondary">{c.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label={c.closeLabel}
              className="w-9 h-9 flex items-center justify-center rounded-full text-brand-text-secondary hover:text-brand-text hover:bg-white/10 cursor-pointer"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </header>

          <div ref={log} aria-live="polite" className="flex-1 overflow-y-auto px-4 py-4 grid content-start gap-3 text-[0.95rem] leading-relaxed">
            <p className="text-xs text-brand-text-secondary">{c.disclosure}</p>
            <p className="justify-self-start max-w-[88%] rounded-2xl rounded-ss-sm bg-brand-surface/70 px-3.5 py-2.5 text-brand-text">{c.greeting}</p>
            {turns.length === 0 ? (
              <div className="flex flex-wrap gap-2">
                {c.suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => ask(s)}
                    className="rounded-full border border-brand-gold/50 px-3 py-1.5 text-sm text-brand-gold hover:bg-brand-gold hover:text-black transition cursor-pointer"
                  >
                    {s}
                  </button>
                ))}
              </div>
            ) : null}
            {turns.map((t, i) =>
              t.role === "user" ? (
                <p key={i} dir="auto" className="justify-self-end max-w-[88%] rounded-2xl rounded-ee-sm bg-brand-gold px-3.5 py-2.5 text-black whitespace-pre-line">
                  {t.content}
                </p>
              ) : (
                <p key={i} className="justify-self-start max-w-[88%] rounded-2xl rounded-ss-sm bg-brand-surface/70 px-3.5 py-2.5 text-brand-text whitespace-pre-line">
                  {t.content}
                </p>
              ),
            )}
            {busy ? <p className="justify-self-start text-sm text-brand-text-secondary animate-pulse">{c.thinking}…</p> : null}
            {failed ? <p role="alert" className="justify-self-start text-sm text-red-300">{c.error}</p> : null}
          </div>

          <div className="border-t border-white/10 px-3 pt-3 pb-2.5">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void ask(text);
              }}
              className="flex items-center gap-2"
            >
              <input
                ref={input}
                type="text"
                dir="auto"
                value={text}
                onChange={(e) => setText(e.target.value)}
                maxLength={MAX_QUESTION}
                aria-label={c.inputLabel}
                placeholder={c.placeholder}
                autoComplete="off"
                enterKeyHint="send"
                className="flex-1 min-w-0 rounded-full bg-brand-surface/70 border border-white/15 px-4 py-2.5 text-base text-brand-text placeholder:text-brand-text-secondary/70 focus:outline-none focus:border-brand-gold"
              />
              <button
                type="submit"
                disabled={busy || text.trim() === ""}
                aria-label={c.send}
                className="w-11 h-11 flex-shrink-0 flex items-center justify-center rounded-full bg-brand-gold text-black disabled:opacity-40 hover:bg-brand-gold-light transition cursor-pointer disabled:cursor-default"
              >
                {/* An arrow pointing the way Hebrew reads. */}
                <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5 fill-none stroke-current" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 12H5M11 6l-6 6 6 6" />
                </svg>
              </button>
            </form>
            <p className="mt-2 text-center">
              <Link href={heSite.bookingFormHref} onClick={() => setOpen(false)} className="text-sm text-brand-gold underline underline-offset-4 hover:text-brand-text">
                {c.bookingCta}
              </Link>
            </p>
          </div>
        </section>
      ) : null}
    </>
  );
}

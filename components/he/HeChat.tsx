"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { heChat } from "@/data/he/chat";
import { heSite } from "@/data/he/site";

type Turn = { role: "user" | "assistant"; content: string };

const AVATAR = "/images/yossi/yossi-ai-avatar.png";
const MAX_QUESTION = 400;
// The greeting's place in the list of things that can be listened to; replies use their own position.
const GREETING = -1;
// A moment of silence, played on the microphone tap so that a phone lets the spoken answer start.
const SILENCE = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=";

// The part of the browser's speech recognition this chat uses.
type Recognition = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};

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
  // Why the last question got no answer: the chat was down, or this visitor asked too much too fast.
  const [failed, setFailed] = useState<"" | "error" | "tooMany">("");
  // Listening to a reply in Yossi's Hebrew voice. `voices` holds, per reply, the signature the chat
  // route gave it; `speaking` is the reply being loaded or played.
  const [voices, setVoices] = useState<Record<number, string>>({});
  const [speaking, setSpeaking] = useState<{ index: number; state: "loading" | "playing" } | null>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  const clips = useRef<Record<number, string>>({});

  const stopSpeaking = () => {
    audio.current?.pause();
    audio.current = null;
    setSpeaking(null);
  };

  const listen = async (index: number, replyText: string, signature?: string) => {
    const wasThis = speaking?.index === index;
    stopSpeaking();
    if (wasThis) return;
    setSpeaking({ index, state: "loading" });
    try {
      let url = clips.current[index];
      if (!url) {
        const res = await fetch("/api/he-speak", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: replyText, voice: index === GREETING ? "greeting" : (signature ?? voices[index]) }),
        });
        if (!res.ok) throw new Error();
        url = URL.createObjectURL(await res.blob());
        clips.current[index] = url;
      }
      // Phones only let sound start from a tap. When the question was spoken, the tap on the
      // microphone opened this player, so the answer can start by itself.
      const player = opened.current ?? new Audio();
      player.src = url;
      audio.current = player;
      player.onended = () => setSpeaking(null);
      await player.play();
      setSpeaking({ index, state: "playing" });
    } catch {
      setSpeaking(null);
    }
  };
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [turns, busy, failed]);

  const listenButton = (index: number, replyText: string) => {
    const state = speaking?.index === index ? speaking.state : null;
    return (
      <button
        type="button"
        onClick={() => void listen(index, replyText)}
        aria-label={state === "playing" ? c.listenStop : state === "loading" ? c.listenLoading : c.listen}
        title={state === "playing" ? c.listenStop : c.listen}
        className="mt-1 w-8 h-8 inline-flex items-center justify-center rounded-full text-brand-text-secondary hover:text-brand-gold hover:bg-white/10 cursor-pointer"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className={`w-[1.15rem] h-[1.15rem] fill-none stroke-current ${state === "loading" ? "animate-pulse text-brand-gold" : ""} ${state === "playing" ? "text-brand-gold" : ""}`} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {state === "playing" ? (
            <rect x="7" y="7" width="10" height="10" rx="1.5" className="fill-current" />
          ) : (
            <>
              <path d="M11 5 6.5 9H3v6h3.5L11 19z" />
              <path d="M15 9.5a3.5 3.5 0 0 1 0 5M17.8 7a7 7 0 0 1 0 10" />
            </>
          )}
        </svg>
      </button>
    );
  };

  const close = () => {
    stopHearing();
    stopSpeaking();
    setOpen(false);
    opener.current?.focus();
  };

  // Asking by voice: the browser turns speech into text (Chrome, Safari and Edge can; where it
  // cannot, the microphone is not shown). A spoken question gets a spoken answer.
  const [canHear, setCanHear] = useState(false);
  const [hearing, setHearing] = useState(false);
  // Why the microphone did not work, said on the page: a failed tap is never silent.
  const [micNote, setMicNote] = useState<"" | "blocked" | "failed">("");
  const recognition = useRef<Recognition | null>(null);
  const opened = useRef<HTMLAudioElement | null>(null);
  useEffect(() => {
    const w = window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown };
    setCanHear(Boolean(w.SpeechRecognition ?? w.webkitSpeechRecognition));
  }, []);

  const stopHearing = () => {
    recognition.current?.abort();
    recognition.current = null;
    setHearing(false);
  };

  const hear = () => {
    if (hearing) return stopHearing();
    if (busy) return;
    stopSpeaking();
    setMicNote("");
    const w = window as unknown as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };
    const Maker = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!Maker) return;
    if (!opened.current) {
      opened.current = new Audio(SILENCE);
      void opened.current.play().catch(() => {});
    }
    const r = new Maker();
    r.lang = "he-IL";
    r.interimResults = true;
    r.continuous = false;
    let heard = "";
    let note: "" | "blocked" | "failed" = "";
    // Phones do not always notice that the speaker has finished, so the chat decides: two
    // seconds of quiet after the last word, or eight seconds with nothing heard at all.
    let quiet: ReturnType<typeof setTimeout> | undefined;
    const wait = (ms: number) => {
      clearTimeout(quiet);
      quiet = setTimeout(() => {
        try {
          r.stop();
        } catch {}
      }, ms);
    };
    r.onresult = (e) => {
      heard = Array.from(e.results, (x) => x[0].transcript).join(" ").slice(0, MAX_QUESTION);
      setText(heard);
      wait(2000);
    };
    r.onerror = (e) => {
      const code = e?.error ?? "";
      if (code === "aborted") return;
      note = code === "not-allowed" || code === "service-not-allowed" || code === "audio-capture" || code === "language-not-supported" ? "blocked" : "failed";
    };
    r.onend = () => {
      clearTimeout(quiet);
      // The visitor pressing the button again is not a failure.
      const stoppedByVisitor = recognition.current !== r;
      recognition.current = null;
      setHearing(false);
      if (heard.trim() !== "") void ask(heard, true);
      else if (note !== "" || !stoppedByVisitor) setMicNote(note || "failed");
    };
    recognition.current = r;
    setHearing(true);
    try {
      r.start();
      wait(8000);
    } catch {
      recognition.current = null;
      setHearing(false);
      setMicNote("failed");
    }
  };

  const ask = async (question: string, spoken = false) => {
    const q = question.trim();
    if (q === "" || busy) return;
    const history = turns;
    setTurns([...history, { role: "user", content: q }]);
    setText("");
    setFailed("");
    setBusy(true);
    try {
      const res = await fetch("/api/he-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: q, history }),
      });
      // 429 is our own limit; 403 is the host firewall refusing (this route never answers 403 itself).
      if (res.status === 429 || res.status === 403) throw new Error("tooMany");
      if (!res.ok) throw new Error();
      const data = (await res.json()) as { reply?: string; voice?: string };
      if (!data.reply) throw new Error();
      if (data.voice) setVoices((v) => ({ ...v, [history.length + 1]: data.voice as string }));
      setTurns((t) => [...t, { role: "assistant", content: data.reply as string }]);
      if (spoken && data.voice) void listen(history.length + 1, data.reply, data.voice);
    } catch (e) {
      setFailed(e instanceof Error && e.message === "tooMany" ? "tooMany" : "error");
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
            {/* The greeting can be listened to as well, so the voice is found before the first question (owner, 2026-12-10). */}
            <div className="justify-self-start max-w-[88%]">
              <p className="rounded-2xl rounded-ss-sm bg-brand-surface/70 px-3.5 py-2.5 text-brand-text">{c.greeting}</p>
              {listenButton(GREETING, c.greeting)}
            </div>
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
                <div key={i} className="justify-self-start max-w-[88%]">
                  <p className="rounded-2xl rounded-ss-sm bg-brand-surface/70 px-3.5 py-2.5 text-brand-text whitespace-pre-line">{t.content}</p>
                  {voices[i] ? listenButton(i, t.content) : null}
                </div>
              ),
            )}
            {busy ? <p className="justify-self-start text-sm text-brand-text-secondary animate-pulse">{c.thinking}…</p> : null}
            {failed ? <p role="alert" className="justify-self-start text-sm text-red-300">{failed === "tooMany" ? c.tooMany : c.error}</p> : null}
            {micNote ? <p role="alert" className="justify-self-start text-sm text-red-300">{micNote === "blocked" ? c.micBlocked : c.micFailed}</p> : null}
          </div>

          <div className="border-t border-white/10 px-3 pt-3 pb-2.5">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void ask(text);
              }}
              className="flex items-center gap-2"
            >
              <div className="relative flex-1 min-w-0">
                <input
                  ref={input}
                  type="text"
                  dir={text === "" ? "rtl" : "auto"}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  maxLength={MAX_QUESTION}
                  aria-label={c.inputLabel}
                  placeholder={hearing ? c.micHearing : canHear ? c.placeholderMic : c.placeholder}
                  autoComplete="off"
                  enterKeyHint="send"
                  className={`w-full rounded-full bg-brand-surface/70 border px-4 py-2.5 ${canHear ? "pl-12" : ""} ${hearing ? "border-brand-gold" : "border-white/15"} text-base text-brand-text placeholder:text-brand-text-secondary/70 ${canHear && !hearing ? "placeholder:text-xs" : ""} focus:outline-none focus:border-brand-gold`}
                />
                {/* The microphone sits at the left end of the box whichever way the typed text runs, and the box keeps room for it. */}
                {canHear ? (
                  <button
                    type="button"
                    onClick={hear}
                    aria-label={hearing ? c.micStop : c.micStart}
                    aria-pressed={hearing}
                    title={hearing ? c.micStop : c.micStart}
                    className={`absolute left-1.5 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full cursor-pointer transition ${hearing ? "bg-brand-gold text-black animate-pulse" : "text-brand-text-secondary hover:text-brand-gold hover:bg-white/10"}`}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5 fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="9" y="3" width="6" height="11" rx="3" />
                      <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" />
                    </svg>
                  </button>
                ) : null}
              </div>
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

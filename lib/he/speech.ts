import { createHmac, timingSafeEqual } from "node:crypto";

// The Hebrew chat can read a reply aloud in Yossi's own Hebrew voice (owner, 2026-12-10).
// The voice is an ElevenLabs clone made from his Nataraj 2022 talk, on the eleven_v4 model.
// He picked it by ear: first the clone of the recording as it was ("a is mine"), which sounded
// "as if it comes from a tin can"; then this one ("use D"), cloned from the same recording with its
// tone corrected and blended with a room-removed copy. Neither id is a secret.
export const HE_VOICE_ID = "pOzBU91w91T8FDKRVPsF";
export const HE_VOICE_MODEL = "eleven_v4";
export const SPEECH_MAX_CHARS = 700;
/** A reply can be listened to for this long after it was written. */
export const SPEECH_TTL_MS = 30 * 60 * 1000;

// This is a real person's voice, and speech costs money per character. So the speech route only
// reads out text this site's own chat route produced, recently: the chat route signs each reply
// together with the time, and the speech route checks both.
const signingKey = (apiKey: string) => createHmac("sha256", apiKey).update("he-speech-v2").digest();
const mac = (text: string, issuedAt: number, apiKey: string) =>
  createHmac("sha256", signingKey(apiKey)).update(`${issuedAt}\n${text}`).digest("hex");

export function signReply(text: string, apiKey: string, now = Date.now()): string {
  return `${now}.${mac(text, now, apiKey)}`;
}

export function isSignedReply(text: string, signature: string, apiKey: string, now = Date.now()): boolean {
  const m = /^(\d{13})\.([0-9a-f]{64})$/.exec(signature);
  if (!m) return false;
  const issuedAt = Number(m[1]);
  if (issuedAt > now + 60_000 || now - issuedAt > SPEECH_TTL_MS) return false;
  return timingSafeEqual(Buffer.from(mac(text, issuedAt, apiKey), "hex"), Buffer.from(m[2], "hex"));
}

// Vowel points and other marks are dropped first, so pointing a sentence does not hide a repeat.
const words = (s: string) => s.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);

/**
 * Whether a reply may be spoken in Yossi's voice. A visitor can try to steer the chat into
 * repeating their own sentence so as to get it in his voice, so a reply is refused when it is not
 * plainly Hebrew, or when it repeats five words in a row of anything the visitor supplied.
 */
export function isSpeakable(reply: string, visitorTexts: readonly string[]): boolean {
  if (reply.length === 0 || reply.length > SPEECH_MAX_CHARS) return false;
  const letters = reply.match(/\p{L}/gu) ?? [];
  const hebrew = letters.filter((ch) => /[\u0590-\u05FF]/.test(ch)).length;
  if (letters.length === 0 || hebrew / letters.length < 0.85) return false;
  const said = ` ${words(reply).join(" ")} `;
  for (const t of visitorTexts) {
    const w = words(t);
    for (let i = 0; i + 5 <= w.length; i++) {
      if (said.includes(` ${w.slice(i, i + 5).join(" ")} `)) return false;
    }
  }
  return true;
}

// A brake on one address asking for speech over and over. It lives in the memory of one server
// instance, so it slows abuse down and does not stop it: before launch the site needs a proper
// limit at the host (see docs/plans/2026-11-23-hebrew-site-implementation.md).
const recent = new Map<string, number[]>();
export function allowSpeech(who: string, now = Date.now(), max = 12, windowMs = 10 * 60 * 1000): boolean {
  const times = (recent.get(who) ?? []).filter((t) => now - t < windowMs);
  if (times.length >= max) {
    recent.set(who, times);
    return false;
  }
  times.push(now);
  recent.set(who, times);
  // When the list grows large, drop addresses whose window has passed, then addresses that have not
  // reached their limit. An address that is being held back stays held back.
  // Never the whole list at once: that would hand everyone a fresh allowance.
  if (recent.size > 5000) {
    for (const [k, v] of recent) if (now - v[v.length - 1] >= windowMs) recent.delete(k);
    for (const [k, v] of recent) {
      if (recent.size <= 4000) break;
      if (k !== who && v.length < max) recent.delete(k);
    }
  }
  return true;
}

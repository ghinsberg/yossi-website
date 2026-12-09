import { createHmac, timingSafeEqual } from "node:crypto";

// The Hebrew chat can read a reply aloud in Yossi's own Hebrew voice (owner, 2026-12-10).
// The voice is an ElevenLabs clone made from his Nataraj 2022 talk; he picked it by ear
// ("a is mine"): that voice on the eleven_v4 model. Neither id is a secret.
export const HE_VOICE_ID = "kRIU7ItqfwbiaDi9RdDQ";
export const HE_VOICE_MODEL = "eleven_v4";
export const SPEECH_MAX_CHARS = 700;

// Speech costs money per character, so the speech route only reads out text this site's own chat
// route produced. The chat route signs each reply; the speech route checks the signature.
const signingKey = (apiKey: string) => createHmac("sha256", apiKey).update("he-speech-v1").digest();

export function signReply(text: string, apiKey: string): string {
  return createHmac("sha256", signingKey(apiKey)).update(text).digest("hex");
}

export function isSignedReply(text: string, signature: string, apiKey: string): boolean {
  if (!/^[0-9a-f]{64}$/.test(signature)) return false;
  const want = Buffer.from(signReply(text, apiKey), "hex");
  return timingSafeEqual(want, Buffer.from(signature, "hex"));
}

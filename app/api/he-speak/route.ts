import { NextRequest, NextResponse } from "next/server";
import { HE_VOICE_ID, HE_VOICE_MODEL, SPEECH_MAX_CHARS, isSignedReply } from "@/lib/he/speech";

// Reads one chat reply aloud in Yossi's Hebrew voice. Only text signed by /api/he-chat is spoken,
// so nobody can use this address to have the voice say something else or to run up the bill.
export async function POST(request: NextRequest) {
  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) return NextResponse.json({ error: "Speech unavailable" }, { status: 503 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const { text, voice } = (body ?? {}) as { text?: unknown; voice?: unknown };
  if (typeof text !== "string" || typeof voice !== "string" || text.length === 0 || text.length > SPEECH_MAX_CHARS) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  if (!isSignedReply(text, voice, apiKey)) return NextResponse.json({ error: "Invalid request" }, { status: 403 });

  try {
    const res = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${HE_VOICE_ID}/stream?output_format=mp3_44100_128`,
      {
        method: "POST",
        headers: { "xi-api-key": apiKey, "Content-Type": "application/json" },
        body: JSON.stringify({ text, model_id: HE_VOICE_MODEL, language_code: "he" }),
        signal: AbortSignal.timeout(60_000),
      },
    );
    if (!res.ok || !res.body) throw new Error(`speech server ${res.status}`);
    return new Response(res.body, { headers: { "Content-Type": "audio/mpeg", "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("he-speak:", err);
    return NextResponse.json({ error: "Speech unavailable" }, { status: 502 });
  }
}

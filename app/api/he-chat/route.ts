import { NextRequest, NextResponse } from "next/server";
import { heKeynotes } from "@/data/he/keynotes";
import { isSpeakable, signReply } from "@/lib/he/speech";
import { allowChat, visitorAddress } from "@/lib/he/rateLimit";
import { buildChatMessage, cleanChatReply, parseChatRequest } from "@/lib/he/chat";

// The Hebrew text chat goes through the site: the chat server only accepts browsers on the English
// addresses, and this keeps the Hebrew house rules where a visitor cannot edit them.
// Same server as the English widget (components/ui/ChatbotMount.tsx), same setting.
const CHAT_SERVER = process.env.NEXT_PUBLIC_YOSSI_AI_URL || "https://yossi-ai-production.up.railway.app";

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const parsed = parseChatRequest(body);
  if (!parsed) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

  // Checked after the request is valid, so a malformed request does not use up a visitor's allowance.
  if (!allowChat(visitorAddress(request.headers))) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const message = buildChatMessage(
    parsed.question,
    parsed.history,
    heKeynotes.map((k) => k.title),
  );
  try {
    const res = await fetch(`${CHAT_SERVER}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, voice_mode: "conversation" }),
      signal: AbortSignal.timeout(45_000),
    });
    if (!res.ok) throw new Error(`chat server ${res.status}`);
    const data = (await res.json()) as { response?: unknown };
    if (typeof data.response !== "string" || data.response.trim() === "") throw new Error("empty reply");
    const reply = cleanChatReply(data.response);
    // With a speech key set, the reply carries a signature that lets /api/he-speak read it aloud.
    const key = process.env.ELEVENLABS_API_KEY;
    // Everything the visitor supplied, the history included, counts as theirs: a reply that repeats
    // it is not put in his voice.
    const theirs = [parsed.question, ...parsed.history.map((t) => t.content)];
    const voice = key && isSpeakable(reply, theirs) ? signReply(reply, key) : undefined;
    return NextResponse.json({ reply, voice });
  } catch (err) {
    console.error("he-chat:", err);
    return NextResponse.json({ error: "Chat unavailable" }, { status: 502 });
  }
}

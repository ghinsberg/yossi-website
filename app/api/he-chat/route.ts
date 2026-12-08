import { NextRequest, NextResponse } from "next/server";
import { heKeynotes } from "@/data/he/keynotes";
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
    return NextResponse.json({ reply: cleanChatReply(data.response) });
  } catch (err) {
    console.error("he-chat:", err);
    return NextResponse.json({ error: "Chat unavailable" }, { status: 502 });
  }
}

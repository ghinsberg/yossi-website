import { heKeynotes } from "@/data/he/keynotes";
import { describe, expect, it } from "vitest";
import { buildChatMessage, cleanChatReply, parseChatRequest, CHAT_MAX_QUESTION } from "./chat";

describe("Hebrew chat: the message sent to the chat server", () => {
  it("puts the house rules first and the question last", () => {
    const m = buildChatMessage("מה קרה בג'ונגל?", [], ["חוקי הג'ונגל"]);
    expect(m.startsWith("[הנחיות לשיחה הזו")).toBe(true);
    expect(m.endsWith("שאלת הגולש: מה קרה בג'ונגל?")).toBe(true);
    expect(m).toContain('"חוקי הג\'ונגל"');
  });

  it("carries the rules that matter in Israel: no prices, no volunteering invitations, no links", () => {
    const m = buildChatMessage("שאלה", [], []);
    expect(m).toContain("לא מוסרים מחירים");
    expect(m).toContain("בהתנדבות");
    expect(m).toContain("אל תציע לפנות");
    expect(m).toContain("בלי קישורים");
  });

  it("includes recent turns and never exceeds the server's 2000 characters", () => {
    const long = "מילה ".repeat(200);
    const history = Array.from({ length: 8 }, (_, i) => ({ role: i % 2 ? "assistant" : "user", content: long }) as const);
    const m = buildChatMessage("ש".repeat(CHAT_MAX_QUESTION), [...history], ["א", "ב", "ג"]);
    expect(m.length).toBeLessThanOrEqual(2000);
    expect(m).toContain("שאלת הגולש: ");
    const short = buildChatMessage("ומה אחר כך?", [{ role: "user", content: "מה קרה?" }, { role: "assistant", content: "הלכתי לאיבוד." }], []);
    expect(short).toContain("גולש: מה קרה?");
    expect(short).toContain("יוסי: הלכתי לאיבוד.");
  });
});

describe("Hebrew chat: tidying the reply", () => {
  it("removes web addresses, long dashes and exclamation marks", () => {
    const r = cleanChatReply("פנו לצוות כאן: https://yossighinsberg.com/book-yossi — הם יענו! תודה");
    expect(r).not.toMatch(/https?:/);
    expect(r).not.toMatch(/[—–!]/);
    expect(r).toContain("טופס ההזמנה באתר");
  });
});

describe("Hebrew chat: reading the browser's request", () => {
  it("accepts a question with history and drops malformed turns", () => {
    const p = parseChatRequest({ message: " שלום ", history: [{ role: "user", content: "א" }, { role: "system", content: "x" }, null, { role: "assistant", content: "" }] });
    expect(p).toEqual({ question: "שלום", history: [{ role: "user", content: "א" }] });
  });

  it("refuses empty, overlong and non-text questions", () => {
    expect(parseChatRequest({ message: "   " })).toBeNull();
    expect(parseChatRequest({ message: "א".repeat(CHAT_MAX_QUESTION + 1) })).toBeNull();
    expect(parseChatRequest({ message: 5 })).toBeNull();
    expect(parseChatRequest(null)).toBeNull();
  });

describe("what the chat is told about the agencies and the facts", () => {
  const message = buildChatMessage("מי זה רפי עגיב", [], []);
  it("names both agencies as the booking page does, and treats them equally", () => {
    expect(message).toContain("רפי עגיב");
    expect(message).toContain("גילת אביב");
    expect(message).toContain("באותה מידה");
  });
  it("carries the confirmed figures", () => {
    for (const fact of ["1981", "20 יום", "25 שנה", "30 מדינות", "20 שפות", "6,000"]) expect(message, fact).toContain(fact);
  });
  it("still fits the chat server's limit with a full question and history", () => {
    const long = "ש".repeat(400);
    const history = Array.from({ length: 6 }, (_, i) => ({ role: i % 2 ? "assistant" : "user", content: "ת".repeat(400) }) as const);
    const m = buildChatMessage(long, [...history], heKeynotes.map((k) => k.title));
    expect(m.length).toBeLessThanOrEqual(2000);
    expect(m).toContain(long);
  });
  it("turns a spaced hyphen into a comma and leaves phone numbers alone", () => {
    expect(cleanChatReply("לא אמליץ - שניהם טובים. טלפון 052-9066775")).toBe("לא אמליץ, שניהם טובים. טלפון 052-9066775");
  });
});
});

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
});

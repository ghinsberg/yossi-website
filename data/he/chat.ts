import { ok } from "./site";

// The Hebrew text chat with Yossi.ai (owner, 2026-12-09: text only, voice comes later).
// Everything here is draft until Yossi approves it. The answers themselves come from the chat
// server; the house rules it follows on this site are in lib/he/chat.ts.
export const heChat = {
  openLabel: ok("שיחה בכתב עם Yossi.ai"),
  // The speech bubble beside the portrait when the cursor is over it (owner, 2026-12-10).
  bubble: ok("דברו איתי"),
  closeLabel: ok("סגירת השיחה"),
  title: ok("Yossi.ai"),
  subtitle: ok("הגרסה הדיגיטלית של יוסי. עונה בכתב ובקול."),
  // Said plainly, once, inside the window: this is an AI, and it can be wrong.
  disclosure: ok("זו בינה מלאכותית שלמדה את הסיפור ואת ההרצאות של יוסי. היא יכולה לטעות."),
  greeting: ok("שלום. אפשר לשאול אותי על הסיפור, על ההרצאות, ועל מה שמתאים לאירוע שלכם."),
  suggestions: [ok("מה קרה בג'ונגל?"), ok("איזו הרצאה מתאימה לכנס שלנו?"), ok("על מה יוסי מדבר?")],
  inputLabel: ok("השאלה שלכם"),
  placeholder: ok("כתבו שאלה"),
  send: ok("שליחה"),
  thinking: ok("כותב תשובה"),
  // The listen button under each reply: the reply read aloud in Yossi's Hebrew voice (owner, 2026-12-10).
  listen: ok("להאזנה"),
  listenLoading: ok("רגע"),
  listenStop: ok("לעצור"),
  // The microphone inside the text box: ask by speaking, and the answer is spoken back (owner, 2026-12-10).
  // What the empty text box says when the microphone is there (owner's words, 2026-12-10).
  placeholderMic: ok("כתבו כאן או לחצו על המיקרופון ודברו"),
  micStart: ok("לשאול בקול"),
  micStop: ok("לסיים להקשיב"),
  micHearing: ok("מקשיב, דברו"),
  // Shown when the microphone cannot be used, so a failed tap is never silent (iPhone report, 2026-12-10).
  micBlocked: ok("המיקרופון לא זמין בדפדפן הזה. אפשר לאשר אותו בהגדרות, או לכתוב את השאלה."),
  micFailed: ok("לא שמעתי. נסו שוב, או כתבו את השאלה."),
  error: ok("לא הצלחתי לענות כרגע. נסו שוב בעוד רגע."),
  // Shown when one visitor has asked many questions in a short time (spending guard, 2026-12-22).
  tooMany: ok("שאלתם הרבה בזמן קצר. אפשר לחזור לשיחה בעוד כמה דקות, או לכתוב לנו דרך טופס ההזמנה."),
  bookingCta: ok("לטופס ההזמנה"),
};

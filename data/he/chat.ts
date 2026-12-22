import { draft } from "./site";

// The Hebrew text chat with Yossi.ai (owner, 2026-12-09: text only, voice comes later).
// Everything here is draft until Yossi approves it. The answers themselves come from the chat
// server; the house rules it follows on this site are in lib/he/chat.ts.
export const heChat = {
  openLabel: draft("שיחה בכתב עם Yossi.ai"),
  // The speech bubble beside the portrait when the cursor is over it (owner, 2026-12-10).
  bubble: draft("דברו איתי"),
  closeLabel: draft("סגירת השיחה"),
  title: draft("Yossi.ai"),
  subtitle: draft("הגרסה הדיגיטלית של יוסי. עונה בכתב ובקול."),
  // Said plainly, once, inside the window: this is an AI, and it can be wrong.
  disclosure: draft("זו בינה מלאכותית שלמדה את הסיפור ואת ההרצאות של יוסי. היא יכולה לטעות."),
  greeting: draft("שלום. אפשר לשאול אותי על הסיפור, על ההרצאות, ועל מה שמתאים לאירוע שלכם."),
  suggestions: [draft("מה קרה בג'ונגל?"), draft("איזו הרצאה מתאימה לכנס שלנו?"), draft("על מה יוסי מדבר?")],
  inputLabel: draft("השאלה שלכם"),
  placeholder: draft("כתבו שאלה"),
  send: draft("שליחה"),
  thinking: draft("כותב תשובה"),
  // The listen button under each reply: the reply read aloud in Yossi's Hebrew voice (owner, 2026-12-10).
  listen: draft("להאזנה"),
  listenLoading: draft("רגע"),
  listenStop: draft("לעצור"),
  // The microphone inside the text box: ask by speaking, and the answer is spoken back (owner, 2026-12-10).
  // What the empty text box says when the microphone is there (owner's words, 2026-12-10).
  placeholderMic: draft("כתבו כאן או לחצו על המיקרופון ודברו"),
  micStart: draft("לשאול בקול"),
  micStop: draft("לסיים להקשיב"),
  micHearing: draft("מקשיב, דברו"),
  // Shown when the microphone cannot be used, so a failed tap is never silent (iPhone report, 2026-12-10).
  micBlocked: draft("המיקרופון לא זמין בדפדפן הזה. אפשר לאשר אותו בהגדרות, או לכתוב את השאלה."),
  micFailed: draft("לא שמעתי. נסו שוב, או כתבו את השאלה."),
  error: draft("לא הצלחתי לענות כרגע. נסו שוב בעוד רגע."),
  // Shown when one visitor has asked many questions in a short time (spending guard, 2026-12-22).
  tooMany: draft("שאלתם הרבה בזמן קצר. אפשר לחזור לשיחה בעוד כמה דקות, או לכתוב לנו דרך טופס ההזמנה."),
  bookingCta: draft("לטופס ההזמנה"),
};

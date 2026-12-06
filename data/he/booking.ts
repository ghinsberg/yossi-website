import { draft, ok } from "./site";

// Booking page, form, agent card and the notification email (read by Yossi and
// the agent, in Hebrew). Everything here is draft until Yossi approves it.
export const heBooking = {
  metaTitle: ok("בדקו פניות תאריך של יוסי לאירוע שלכם "),
  metaDescription: draft("הזמנת הרצאה של יוסי גינסברג, בעברית."),
  title: ok("בדקו פניות תאריך של יוסי לאירוע שלכם "),
  // Changed 2026-11-28 (two agents, owner's instruction). Was "ספרו לנו על
  // האירוע ונחזור אליכם.", which implied one party replies. Reworded the same
  // day (review): it now carries the one sentence about the two agencies, so
  // the section below does not repeat it.
  // Owner, 2026-11-28: "Only through one of these two bureaus." His wording
  // choice the same day: "דרך", without "רק".
  intro: draft("את ההרצאות של יוסי בישראל מזמינים דרך אחת משתי סוכנויות המרצים שלמטה. אפשר לפנות ישירות לזו שאתם מעדיפים, או למלא את הטופס ולבחור למי מהן לשלוח את הפנייה."),
  // Added 2026-11-28. Above the two agent cards, which are shown side by side
  // and equally, in an order chosen at random for each visit.
  agents: {
    title: draft("סוכנויות המרצים"),
    // Retired 2026-11-28 (review): directly under the heading it repeated the
    // intro, which now says it. Renders nothing while "".
    line: "",
    // Added 2026-11-28 (review). Under the heading, above the cards: on a phone
    // the form is nearly two screens down. Links to #tofes.
    formLink: draft("למילוי טופס ההזמנה"),
  },
  agentCard: {
    // Retired 2026-11-28: the card no longer says who handles the enquiry.
    title: "",
    phoneLabel: draft("טלפון"),
    emailLabel: draft("אימייל"),
    // Added 2026-11-28 (benchmark, item 1). The visible WhatsApp button text.
    whatsappLabel: draft("שליחת הודעה בוואטסאפ"),
    // Read by screen readers after a link that opens a new window.
    newWindow: draft("נפתח בחלון חדש"),
  },
  // Added 2026-11-28. The opening line pre-filled in WhatsApp. callAria and
  // whatsappAria were the mobile bar's icon buttons, retired the same day: the
  // bar now holds the booking link alone.
  agentContact: {
    whatsappText: draft("שלום, אשמח לבדוק זמינות להרצאה של יוסי גינסברג."),
    callAria: "",
    whatsappAria: "",
  },
  // Added 2026-11-28 (benchmark, item 4). Shown between the agent card and the
  // form. No reply time: the English site gives two (24 and 48 hours).
  quoteNote: draft("המחיר משתנה לפי סוג האירוע, המיקום והפורמט, וכל הצעת מחיר נבנית לאירוע עצמו."),
  // Inside <noscript>, above the form. Reworded 2026-11-28: both agents' details
  // are now in the page itself, so only the form needs JavaScript.
  noscript: draft("כדי לשלוח את הטופס יש להפעיל JavaScript בדפדפן. אפשר גם לפנות ישירות לאחת הסוכנויות, בטלפון או באימייל שמופיעים למעלה."),
  form: {
    ariaLabel: draft("טופס הזמנת הרצאה"),
    requiredNote: draft("שדות המסומנים בכוכבית הם שדות חובה"),
    requiredMark: draft("שדה חובה"),
    optionalMark: draft("לא חובה"),
    submit: draft("שליחה"),
    sending: draft("שולחים..."),
    fields: {
      name: { label: draft("שם מלא"), placeholder: draft("שם פרטי ושם משפחה") },
      organisation: { label: draft("ארגון או חברה"), placeholder: draft("שם הארגון") },
      phone: { label: draft("טלפון"), placeholder: draft("050-0000000") },
      email: { label: draft("אימייל"), placeholder: draft("name@company.com") },
      eventDate: { label: draft("תאריך האירוע"), placeholder: draft("למשל: מרץ 2027") },
      eventLocation: { label: draft("מיקום האירוע"), placeholder: draft("עיר או אולם") },
      audienceSize: { label: draft("מספר משתתפים משוער"), placeholder: draft("למשל: 200") },
      message: { label: draft("ספרו לנו על האירוע"), placeholder: draft("מה האירוע, באולם או מרחוק, ומה חשוב לכם שיקרה בו") },
    },
    errors: {
      required: draft("שדה חובה"),
      invalidEmail: draft("כתובת האימייל לא תקינה"),
      submitFailed: draft("השליחה לא הצליחה. הפרטים שמילאתם עדיין בטופס, אפשר לנסות שוב."),
      // One line above the fields when validation fails ({count} is a number).
      summaryOne: draft("יש שדה אחד שצריך לתקן."),
      summaryMany: draft("יש {count} שדות שצריך לתקן."),
    },
    // Label of the hidden anti-spam field. People never see it; bots fill it.
    honeypotLabel: draft("לא למילוי"),
    // Added 2026-11-28. The required choice at the top of the form: the two
    // agents' Hebrew names (from agents.ts), in the cards' order, none preselected.
    agentChoice: {
      legend: draft("למי לשלוח את הפנייה?"),
      error: draft("בחרו למי לשלוח את הפנייה"),
    },
  },
  email: {
    subjectLabel: draft("פנייה להרצאה"),
    title: draft("פנייה חדשה להזמנת הרצאה"),
    // Changed 2026-11-28 (was the old word for agent; the glossary now says
    // סוכנות): the agency the visitor chose in the form.
    agentLabel: draft("הסוכנות שנבחרה"),
    footer: draft("נשלח מטופס ההזמנה באתר העברי"),
    attributionTitle: draft("מאיפה הגיעו"),
    labels: {
      name: draft("שם"),
      email: draft("אימייל"),
      organisation: draft("ארגון"),
      phone: draft("טלפון"),
      eventDate: draft("תאריך האירוע"),
      eventLocation: draft("מיקום"),
      audienceSize: draft("גודל קהל"),
      message: draft("הודעה"),
      source: draft("מקור"),
      medium: draft("ערוץ"),
      campaign: draft("קמפיין"),
      content: draft("וריאנט"),
      term: draft("מונח"),
      referrer: draft("הגיעו מ"),
      landed: draft("עמוד נחיתה"),
    },
  },
};

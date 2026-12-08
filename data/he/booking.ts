import { draft, ok } from "./site";

// Booking page, form, agent card and the notification email (read by Yossi and
// the agent, in Hebrew). Everything here is draft until Yossi approves it.
export const heBooking = {
  metaTitle: ok("בדקו פניות תאריך של יוסי לאירוע שלכם "),
  metaDescription: ok("הזמנת הרצאה של יוסי גינסברג, בעברית."),
  title: ok("בדקו פניות תאריך של יוסי לאירוע שלכם "),
  // Changed 2026-11-28 (two agents, owner's instruction). Was "ספרו לנו על
  // האירוע ונחזור אליכם.", which implied one party replies. Reworded the same
  // day (review): it now carries the one sentence about the two agencies, so
  // the section below does not repeat it.
  // Owner, 2026-11-28: "Only through one of these two bureaus." His wording
  // choice the same day: "דרך", without "רק".
  intro: ok("את ההרצאות של יוסי בישראל מזמינים דרך אחת משתי סוכנויות המרצים שלמטה. אפשר לפנות ישירות לזו שאתם מעדיפים, או למלא את הטופס ולבחור למי מהן לשלוח את הפנייה."),
  // Added 2026-11-28. Above the two agent cards, which are shown side by side
  // and equally, in an order chosen at random for each visit.
  agents: {
    title: ok("סוכנויות המרצים"),
    // Retired 2026-11-28 (review): directly under the heading it repeated the
    // intro, which now says it. Renders nothing while "".
    line: "",
    // Added 2026-11-28 (review). Under the heading, above the cards: on a phone
    // the form is nearly two screens down. Links to #tofes.
    formLink: ok("למילוי טופס ההזמנה"),
  },
  agentCard: {
    // Retired 2026-11-28: the card no longer says who handles the enquiry.
    title: "",
    phoneLabel: ok("טלפון"),
    emailLabel: ok("אימייל"),
    // Added 2026-11-28 (benchmark, item 1). The visible WhatsApp button text.
    whatsappLabel: ok("שליחת הודעה בוואטסאפ"),
    // Read by screen readers after a link that opens a new window.
    newWindow: ok("נפתח בחלון חדש"),
  },
  // Added 2026-11-28. The opening line pre-filled in WhatsApp. callAria and
  // whatsappAria were the mobile bar's icon buttons, retired the same day: the
  // bar now holds the booking link alone.
  agentContact: {
    whatsappText: ok("שלום, אשמח לבדוק זמינות להרצאה של יוסי גינסברג."),
    callAria: "",
    whatsappAria: "",
  },
  // Added 2026-11-28 (benchmark, item 4). Shown between the agent card and the
  // form. No reply time: the English site gives two (24 and 48 hours).
  quoteNote: "",
  // Inside <noscript>, above the form. Reworded 2026-11-28: both agents' details
  // are now in the page itself, so only the form needs JavaScript.
  noscript: ok("כדי לשלוח את הטופס יש להפעיל JavaScript בדפדפן. אפשר גם לפנות ישירות לאחת הסוכנויות, בטלפון או באימייל שמופיעים למעלה."),
  form: {
    ariaLabel: ok("טופס הזמנת הרצאה"),
    requiredNote: ok("שדות המסומנים בכוכבית הם שדות חובה"),
    requiredMark: ok("שדה חובה"),
    optionalMark: ok("לא חובה"),
    submit: ok("שליחה"),
    sending: ok("שולחים..."),
    fields: {
      name: { label: ok("שם מלא"), placeholder: ok("שם פרטי ושם משפחה") },
      organisation: { label: ok("ארגון או חברה"), placeholder: ok("שם הארגון") },
      phone: { label: ok("טלפון"), placeholder: ok("050-0000000") },
      email: { label: ok("אימייל"), placeholder: ok("name@company.com") },
      eventDate: { label: ok("תאריך האירוע"), placeholder: ok("למשל: מרץ 2027") },
      eventLocation: { label: ok("מיקום האירוע"), placeholder: ok("עיר או אולם") },
      audienceSize: { label: ok("מספר משתתפים משוער"), placeholder: ok("למשל: 200") },
      message: { label: ok("ספרו לנו על האירוע"), placeholder: ok("מה האירוע, באולם או מרחוק, ומה חשוב לכם שיקרה בו") },
    },
    errors: {
      required: ok("שדה חובה"),
      invalidEmail: ok("כתובת האימייל לא תקינה"),
      submitFailed: ok("השליחה לא הצליחה. הפרטים שמילאתם עדיין בטופס, אפשר לנסות שוב."),
      // One line above the fields when validation fails ({count} is a number).
      summaryOne: ok("יש שדה אחד שצריך לתקן."),
      summaryMany: ok("יש {count} שדות שצריך לתקן."),
    },
    // Label of the hidden anti-spam field. People never see it; bots fill it.
    honeypotLabel: ok("לא למילוי"),
    // Added 2026-11-28. The required choice at the top of the form: the two
    // agents' Hebrew names (from agents.ts), in the cards' order, none preselected.
    agentChoice: {
      legend: ok("למי לשלוח את הפנייה?"),
      error: ok("בחרו למי לשלוח את הפנייה"),
    },
  },
  email: {
    subjectLabel: ok("פנייה להרצאה"),
    title: ok("פנייה חדשה להזמנת הרצאה"),
    // Changed 2026-11-28 (was the old word for agent; the glossary now says
    // סוכנות): the agency the visitor chose in the form.
    agentLabel: ok("הסוכנות שנבחרה"),
    footer: ok("נשלח מטופס ההזמנה באתר העברי"),
    attributionTitle: ok("מאיפה הגיעו"),
    labels: {
      name: ok("שם"),
      email: ok("אימייל"),
      organisation: ok("ארגון"),
      phone: ok("טלפון"),
      eventDate: ok("תאריך האירוע"),
      eventLocation: ok("מיקום"),
      audienceSize: ok("גודל קהל"),
      message: ok("הודעה"),
      source: ok("מקור"),
      medium: ok("ערוץ"),
      campaign: ok("קמפיין"),
      content: ok("וריאנט"),
      term: ok("מונח"),
      referrer: ok("הגיעו מ"),
      landed: ok("עמוד נחיתה"),
    },
  },
};

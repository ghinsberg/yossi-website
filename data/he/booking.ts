import { draft } from "./site";

// Booking page, form, agent card and the notification email (read by Yossi and
// the agent, in Hebrew). Everything here is draft until Yossi approves it.
export const heBooking = {
  metaTitle: draft("הזמנת הרצאה"),
  metaDescription: draft("הזמנת הרצאה של יוסי גינסברג, בעברית."),
  title: draft("הזמנת הרצאה"),
  intro: draft("ספרו לנו על האירוע ונחזור אליכם."),
  agentCard: {
    title: draft("הפנייה תטופל על ידי"),
    phoneLabel: draft("טלפון"),
    emailLabel: draft("אימייל"),
    // Added 2026-11-28 (benchmark, item 1). The visible WhatsApp button text.
    whatsappLabel: draft("שליחת הודעה בוואטסאפ"),
    // Read by screen readers after a link that opens a new window.
    newWindow: draft("נפתח בחלון חדש"),
  },
  // Added 2026-11-28. The opening line pre-filled in WhatsApp, and the
  // accessible names of the mobile bar's icon buttons ({name} is the agent's
  // Hebrew name; the Hebrew prefix ל attaches to it).
  agentContact: {
    whatsappText: draft("שלום, אשמח לבדוק זמינות להרצאה של יוסי גינסברג."),
    callAria: draft("התקשרות ל{name}"),
    whatsappAria: draft("הודעת וואטסאפ ל{name}"),
  },
  // Added 2026-11-28 (benchmark, item 4). Shown between the agent card and the
  // form. No reply time: the English site gives two (24 and 48 hours).
  quoteNote: draft("המחיר משתנה לפי סוג האירוע, המיקום והפורמט, וכל הצעת מחיר נבנית לאירוע עצמו."),
  // Added 2026-11-28. Inside <noscript> in the agent card's slot.
  noscript: draft("כדי לשלוח את הטופס ולראות את פרטי הנציג, יש להפעיל JavaScript בדפדפן."),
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
  },
  email: {
    subjectLabel: draft("פנייה להרצאה"),
    title: draft("פנייה חדשה להזמנת הרצאה"),
    agentLabel: draft("נציג"),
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

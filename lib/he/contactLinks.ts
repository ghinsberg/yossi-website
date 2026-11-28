// Link builders for an agent's phone and WhatsApp. Pure functions, unit tested.

/** A tel: link in international form. "052-906 6775" -> "tel:+972529066775".
 *  A number already in international form ("+972...", "972...") keeps its digits. */
export function telHref(phone: string): string {
  const trimmed = phone.trim();
  const digits = trimmed.replace(/\D/g, "");
  if (trimmed.startsWith("+")) return `tel:+${digits}`;
  if (digits.startsWith("0")) return `tel:+972${digits.slice(1)}`;
  return `tel:+${digits}`;
}

/** A WhatsApp click-to-chat link with a pre-written opening line.
 *  `number` is digits in international form; anything else is stripped. */
export function whatsappHref(number: string, text: string): string {
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

/** Fills {name} in a label template. */
export function withName(template: string, name: string): string {
  return template.replace("{name}", name);
}

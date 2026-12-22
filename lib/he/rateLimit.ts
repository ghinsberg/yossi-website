// Brakes on the chat and the voice, which spend real money on every call.
//
// The firm limit lives at the host: a Vercel firewall rule on paths starting /api/he-
// (40 requests per address per 10 minutes, set 2026-12-22 on the draft project; it must be
// set again on whichever project serves the live site). These brakes are the second layer.
// They live in the memory of one server instance, so they slow abuse down and do not stop it.

/** A sliding-window counter per key. Returns a function that answers "may this key go now?". */
export function createLimiter(defaultMax: number, defaultWindowMs: number) {
  const recent = new Map<string, number[]>();
  return function allow(who: string, now = Date.now(), max = defaultMax, windowMs = defaultWindowMs): boolean {
    const times = (recent.get(who) ?? []).filter((t) => now - t < windowMs);
    if (times.length >= max) {
      recent.set(who, times);
      return false;
    }
    times.push(now);
    recent.set(who, times);
    // When the list grows large, drop keys whose window has passed, then keys that have not
    // reached their limit. A key that is being held back stays held back.
    // Never the whole list at once: that would hand everyone a fresh allowance.
    if (recent.size > 5000) {
      for (const [k, v] of recent) if (now - v[v.length - 1] >= windowMs) recent.delete(k);
      for (const [k, v] of recent) {
        if (recent.size <= 4000) break;
        if (k !== who && v.length < max) recent.delete(k);
      }
    }
    return true;
  };
}

/** The visitor's address as the host reports it. */
export function visitorAddress(headers: Headers): string {
  return headers.get("x-real-ip") ?? headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
}

const ALL = "*";
const perVisitorChat = createLimiter(20, 10 * 60 * 1000);
const allChat = createLimiter(400, 60 * 60 * 1000);

/** One address may ask 20 questions in 10 minutes; one server instance answers 400 an hour in all. */
export function allowChat(who: string, now = Date.now()): boolean {
  if (!perVisitorChat(who, now)) return false;
  return allChat(ALL, now);
}

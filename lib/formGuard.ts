// Screens booking-form submissions for profanity, slurs and hostile abuse.
// Matching is token-based so ordinary words that contain a short curse
// ("class", "Scunthorpe", "Fukuoka", "Kos", "Yamashita", "להאזין") are never caught.

const LEET: Record<string, string> = {
  "@": "a", "4": "a", "3": "e", "1": "i", "!": "i", "|": "i",
  "0": "o", "$": "s", "5": "s", "7": "t", "+": "t",
};

// A token containing any of these is abusive wherever it appears in the word.
const ROOTS = [
  "fuck", "fvck", "motherf", "cunt", "bitch", "asshole", "whore", "slut", "bullshit", "horseshit", "dipshit",
  "nigger", "nigga", "faggot", "wanker", "dickhead", "zionazi", "sharmouta", "sharmuta",
];

// Tokens that are only abusive as whole words.
const WORDS = new Set([
  "shit", "shits", "shite", "shitty", "shitting", "shithead", "shitshow",
  "fag", "fags", "kike", "kikes", "twat", "pussy", "retard", "retards", "scum", "bastard", "bastards",
  "זין", "זונה", "שרמוטה", "מניאק", "חרא", "כוסאמק", "כוסעמק", "מזדיין", "תזדיין",
  "شرموطة", "كس",
]);

// Phrases that are hostile even without a curse word.
const PHRASES = [
  "death to", "gas the", "heil hitler", "sieg heil", "kill the jews", "kill all jews",
  "jewish pigs", "zionist pigs", "israeli pigs", "zio pigs", "khaybar", "ya yahud",
  "go to hell", "piss off", "kos omak", "kus omak",
  "בן זונה", "כוס אמק", "כוס אמא", "יא זין", "לך תזדיין",
];

const ALLOW = new Set([
  "scunthorpe", "bitche", "slutsk", "snigger", "sniggered", "sniggering", "sniggers",
]);

// Fillers tried in place of "*" so that "sh*t", "b*tch" and "f**k" are recognised.
const STAR_FILLERS = ["u", "i", "a", "o", "e", "uc", "ck"];

function normalize(text: string): string {
  return text
    .normalize("NFKC")
    .replace(/[​-‏⁠﻿]/g, "")
    .toLowerCase()
    .replace(/[@4310|!$57+]/g, (c) => LEET[c] ?? c);
}

function collapseRepeats(s: string): string {
  return s.replace(/(\p{L})\1+/gu, "$1");
}

// Joins spaced-out letters ("f u c k", "f.u.c.k", "f-u-c-k") into one word.
function joinSpacedLetters(s: string): string {
  return s.replace(/(?<!\p{L})(?:\p{L}[\s.\-_]){2,}\p{L}(?!\p{L})/gu, (m) => m.replace(/[^\p{L}]/gu, ""));
}

const COLLAPSED_ROOTS = ROOTS.map(collapseRepeats);

function abusiveToken(token: string): boolean {
  if (ALLOW.has(token)) return false;
  const collapsed = collapseRepeats(token);
  if (WORDS.has(token) || WORDS.has(collapsed)) return true;
  return ROOTS.some((r, i) => token.includes(r) || collapsed.includes(COLLAPSED_ROOTS[i]));
}

export type GuardResult = { blocked: false } | { blocked: true; reason: string };

export function screenSubmission(values: unknown[]): GuardResult {
  const raw = values.map((v) => (v == null ? "" : typeof v === "string" ? v : JSON.stringify(v))).join(" | ");
  const text = joinSpacedLetters(normalize(raw));

  const spaced = ` ${text.replace(/[^\p{L}]+/gu, " ").trim()} `;
  for (const phrase of PHRASES) {
    if (spaced.includes(` ${phrase} `)) return { blocked: true, reason: `phrase: ${phrase}` };
  }

  for (const starred of text.split(/[^\p{L}*]+/u).filter((t) => t.includes("*"))) {
    for (const filler of STAR_FILLERS) {
      const candidate = starred.replace(/\*+/g, filler);
      if (/\p{L}/u.test(candidate) && abusiveToken(candidate)) {
        return { blocked: true, reason: `starred: ${starred}` };
      }
    }
  }

  for (const token of text.split(/[^\p{L}]+/u)) {
    if (token && abusiveToken(token)) return { blocked: true, reason: `word: ${token}` };
  }

  return { blocked: false };
}

export function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

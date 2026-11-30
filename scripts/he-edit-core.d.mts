// Types for he-edit-core.mjs, so TypeScript callers (its tests) are checked.
export type StringStatus = "draft" | "approved" | "plain";
export type FoundString = { path: string; text: string; status: StringStatus; start: number; end: number };
/** One of: { ok, source, status, text } | { conflict, current } | { error }. */
export type EditResult = {
  ok?: true;
  source?: string;
  status?: "saved" | "approved" | "removed" | "reverted";
  text?: string;
  conflict?: true;
  current?: string;
  error?: string;
};
export type LogEntry = { time: string; file: string; path: string; before: string; after: string; status: string };

export function enumerateStrings(source: string, fileName?: string): FoundString[];
export function quote(text: string): string;
export function cleanText(raw: unknown): { text: string; error?: undefined } | { error: string; text?: undefined };
export function ensureImport(source: string, name: string, fileName?: string): string;
export function dropUnusedImport(source: string, name: string, fileName?: string): string;
export function applyEdit(
  source: string,
  fileName: string,
  path: string,
  before: string,
  after: string,
  wrapper?: "ok" | "draft",
): EditResult;
export function parseId(id: unknown): { file: string; path: string } | null;
export function isAllowedFile(file: unknown): boolean;
export const ALLOWED_ORIGIN: string;
export function originAllowed(origin: string | undefined): boolean;
export function findRevert(entries: LogEntry[], id: string, currentText: string): LogEntry | null;

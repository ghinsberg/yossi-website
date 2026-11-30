// Pure logic for the local Hebrew copy editor (scripts/he-edit-server.mjs).
// Finds every draft("...") / ok("...") string in a data/he source file by
// parsing it with the TypeScript compiler API (the modules are never imported),
// and rewrites exactly one of them, leaving every other byte of the file alone.
import ts from "typescript";

const WRAPPERS = new Set(["draft", "ok"]);
const HEBREW = /[֐-׿יִ-ﭏ]/;
/** The draft stamp characters. Never allowed in an edit. */
const STAMP = /[⟦⟧]/;

const parse = (source, fileName = "x.ts") =>
  ts.createSourceFile(fileName, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);

const isStringLit = (n) => ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n);

/** Strips `as`, `satisfies`, `<T>x` and parentheses around a value. */
function unwrap(n) {
  while (
    ts.isAsExpression(n) ||
    ts.isParenthesizedExpression(n) ||
    ts.isTypeAssertionExpression(n) ||
    (ts.isSatisfiesExpression && ts.isSatisfiesExpression(n))
  ) n = n.expression;
  return n;
}

function propName(name) {
  if (ts.isIdentifier(name) || ts.isPrivateIdentifier(name)) return name.text;
  if (ts.isStringLiteral(name) || ts.isNumericLiteral(name) || ts.isNoSubstitutionTemplateLiteral(name)) return name.text;
  return null; // computed keys are not followed
}

/**
 * Every editable string in one source file, in source order.
 * Each entry: { path, text, status, start, end, refs } where status is
 * "draft" | "approved" | "plain", start/end is the range of the whole call
 * (or of the bare literal for "plain"). "plain" covers bare "" slots and any
 * bare Hebrew literal. `path` has the shape scripts/export-he-copy.ts uses:
 * exportName.key.sub[index].
 */
export function enumerateStrings(source, fileName) {
  const sf = parse(source, fileName);
  const out = [];
  const visit = (node, path) => {
    const n = unwrap(node);
    if (ts.isCallExpression(n) && ts.isIdentifier(n.expression) && WRAPPERS.has(n.expression.text)) {
      if (n.arguments.length === 1 && isStringLit(n.arguments[0])) {
        out.push({
          path,
          text: n.arguments[0].text,
          status: n.expression.text === "ok" ? "approved" : "draft",
          start: n.getStart(sf),
          end: n.getEnd(),
        });
      }
      return;
    }
    if (isStringLit(n)) {
      if (n.text === "" || HEBREW.test(n.text)) {
        out.push({ path, text: n.text, status: "plain", start: n.getStart(sf), end: n.getEnd() });
      }
      return;
    }
    if (ts.isObjectLiteralExpression(n)) {
      for (const p of n.properties) {
        if (!ts.isPropertyAssignment(p)) continue;
        const k = propName(p.name);
        if (k === null) continue;
        visit(p.initializer, path ? `${path}.${k}` : k);
      }
      return;
    }
    if (ts.isArrayLiteralExpression(n)) {
      n.elements.forEach((e, i) => visit(e, `${path}[${i}]`));
    }
  };
  for (const st of sf.statements) {
    if (!ts.isVariableStatement(st)) continue;
    for (const d of st.declarationList.declarations) {
      if (ts.isIdentifier(d.name) && d.initializer) visit(d.initializer, d.name.text);
    }
  }
  return out;
}

/** A double-quoted, correctly escaped TypeScript string literal. */
export function quote(text) {
  // JSON string syntax is valid JS; also escape U+2028/2029 for older parsers.
  return JSON.stringify(text).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
}

/**
 * Turns what the owner typed into the single-line text the site uses, or an
 * error. Typed line breaks (and tabs) become one space each run.
 */
export function cleanText(raw) {
  if (typeof raw !== "string") return { error: "Text must be a string." };
  if (STAMP.test(raw)) return { error: "The text contains the draft stamp brackets, which are not allowed." };
  const text = raw.replace(/[ \t]*(?:\r\n|\r|\n|\t)+[ \t]*/g, " ");
  if (/[\u0000-\u001F\u007F]/.test(text)) return { error: "The text contains a control character." };
  return { text };
}

/** Adds `name` to the import from ./site (or @/data/he/site) when missing. */
export function ensureImport(source, name, fileName) {
  if (/(^|\/)site\.ts$/.test(fileName ?? "")) return source; // defines the wrappers
  const sf = parse(source, fileName);
  for (const st of sf.statements) {
    if (!ts.isImportDeclaration(st) || !ts.isStringLiteral(st.moduleSpecifier)) continue;
    const spec = st.moduleSpecifier.text;
    if (spec !== "./site" && spec !== "@/data/he/site") continue;
    const nb = st.importClause?.namedBindings;
    if (!nb || !ts.isNamedImports(nb)) continue;
    if (nb.elements.some((e) => e.name.text === name)) return source;
    const last = nb.elements[nb.elements.length - 1];
    if (!last) {
      const open = nb.getStart(sf) + 1;
      return `${source.slice(0, open)} ${name} ${source.slice(open, nb.getEnd() - 1)}${source.slice(nb.getEnd() - 1)}`;
    }
    const at = last.getEnd();
    return `${source.slice(0, at)}, ${name}${source.slice(at)}`;
  }
  return `import { ${name} } from "./site";\n${source}`;
}

/** Removes `name` from the ./site import when nothing else in the file uses it. */
export function dropUnusedImport(source, name, fileName) {
  if (/(^|\/)site\.ts$/.test(fileName ?? "")) return source;
  const sf = parse(source, fileName);
  let spec = null;
  let uses = 0;
  const walk = (n) => {
    if (ts.isImportSpecifier(n) && n.name.text === name) spec = n;
    else if (ts.isIdentifier(n) && n.text === name && !(n.parent && ts.isImportSpecifier(n.parent))) uses++;
    ts.forEachChild(n, walk);
  };
  walk(sf);
  if (!spec || uses > 0) return source;
  const list = spec.parent.elements;
  if (list.length === 1) return source; // keep a lone import; removing the line is not this tool's job
  const i = list.indexOf(spec);
  // Remove the specifier and one adjoining comma.
  const start = i === 0 ? spec.getStart(sf) : list[i - 1].getEnd();
  const end = i === 0 ? list[1].getStart(sf) : spec.getEnd();
  return source.slice(0, start) + source.slice(end);
}

/**
 * Rewrites the string at `path`. Returns one of:
 *  { ok: true, source, status, text }   status "saved" | "approved" | "removed" | "reverted"
 *  { conflict: true, current }          the file no longer holds `before`
 *  { error }                            not found, bad text
 * wrapper "ok" (an owner edit) or "draft" (an undo). Empty text writes "".
 */
export function applyEdit(source, fileName, path, before, after, wrapper = "ok") {
  const cleaned = cleanText(after);
  if (cleaned.error) return { error: cleaned.error };
  const text = cleaned.text;
  const found = enumerateStrings(source, fileName).filter((s) => s.path === path);
  if (found.length !== 1) return { error: `No single string at ${path}.` };
  const target = found[0];
  if (target.text !== before) return { conflict: true, current: target.text };
  const removed = text.trim() === "";
  const replacement = removed ? '""' : `${wrapper}(${quote(text)})`;
  let out = source.slice(0, target.start) + replacement + source.slice(target.end);
  if (!removed && wrapper === "ok") out = approveReferences(out, fileName, path);
  if (!removed) out = ensureImport(out, wrapper, fileName);
  // An undo or a removal can leave a wrapper imported but unused: drop it.
  for (const name of ["ok", "draft"]) out = dropUnusedImport(out, name, fileName);
  // Prove it: the rewritten file must hold exactly the new text at that path.
  const check = enumerateStrings(out, fileName).filter((s) => s.path === path);
  const want = removed ? "" : text;
  if (check.length !== 1 || check[0].text !== want) return { error: "Internal check failed; nothing was written." };
  const status = wrapper === "draft" ? "reverted" : removed ? "removed" : text === before ? "approved" : "saved";
  return { ok: true, source: out, status, text: want };
}

/**
 * A value used elsewhere in the same file as draft(<path>) (keynote titles are
 * draft(heKeynoteNames.map)) is approved with it: draft(a.b) becomes ok(a.b).
 */
function approveReferences(source, fileName, path) {
  if (!/^[A-Za-z_$][\w$]*(\.[A-Za-z_$][\w$]*)+$/.test(path)) return source;
  const sf = parse(source, fileName);
  const hits = [];
  const walk = (n) => {
    if (
      ts.isCallExpression(n) &&
      ts.isIdentifier(n.expression) &&
      n.expression.text === "draft" &&
      n.arguments.length === 1 &&
      ts.isPropertyAccessExpression(n.arguments[0]) &&
      n.arguments[0].getText(sf) === path
    ) hits.push(n.expression);
    ts.forEachChild(n, walk);
  };
  walk(sf);
  let out = source;
  for (const id of hits.sort((a, b) => b.getStart(sf) - a.getStart(sf))) {
    out = out.slice(0, id.getStart(sf)) + "ok" + out.slice(id.getEnd());
  }
  return out;
}

/** The "file:path" ids are split here; file must be data/he/<name>.ts. */
export function parseId(id) {
  if (typeof id !== "string") return null;
  const i = id.indexOf(":");
  if (i < 0) return null;
  const file = id.slice(0, i);
  const path = id.slice(i + 1);
  if (!isAllowedFile(file) || !path) return null;
  return { file, path };
}

/** Only top-level data/he/*.ts files, never tests. */
export function isAllowedFile(file) {
  return (
    typeof file === "string" &&
    /^data\/he\/[A-Za-z0-9_-]+\.ts$/.test(file) &&
    !/\.test\.ts$/.test(file) &&
    !/\.d\.ts$/.test(file)
  );
}

/** The one browser origin the edit server answers. */
export const ALLOWED_ORIGIN = "http://he.localhost:3100";
export const originAllowed = (origin) => origin === ALLOWED_ORIGIN;

/**
 * The log entry an undo restores: the newest entry for `id` whose `after`
 * is the text the file holds now, skipping undo entries themselves.
 */
export function findRevert(entries, id, currentText) {
  for (let i = entries.length - 1; i >= 0; i--) {
    const e = entries[i];
    if (`${e.file}:${e.path}` !== id) continue;
    if (e.status === "reverted") {
      // An undo moves the text back; keep walking to the entry before it.
      continue;
    }
    if (e.after === currentText || (e.status === "removed" && currentText === "")) return e;
  }
  return null;
}

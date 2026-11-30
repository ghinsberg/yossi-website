// Local edit helper for the Hebrew site (npm run he:edit starts it).
// Listens on 127.0.0.1:3101 only and answers only the page at
// http://he.localhost:3100. It reads and rewrites draft("...") / ok("...")
// strings in data/he/*.ts and appends every save to the edits log. It never
// runs git, never deletes a file, and touches nothing else.
//
// Options (env): HE_EDIT_DATA_DIR (default data/he), HE_EDIT_LOG (default
// docs/plans/he-copy-deck/edits-log.jsonl), HE_EDIT_PORT (default 3101).
import { createServer } from "node:http";
import { appendFileSync, existsSync, readFileSync, readdirSync, realpathSync, renameSync, writeFileSync } from "node:fs";
import { basename, dirname, join, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { applyEdit, enumerateStrings, findRevert, isAllowedFile, originAllowed, ALLOWED_ORIGIN, parseId } from "./he-edit-core.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const MAX_BODY = 64 * 1024;

export function createEditServer({ dataDir, logPath }) {
  const dir = realpathSync(resolve(dataDir));

  /** data/he/<name>.ts -> absolute path inside dir, or null. */
  const fileFor = (file) => {
    if (!isAllowedFile(file)) return null;
    const abs = join(dir, basename(file));
    if (!existsSync(abs)) return null;
    const real = realpathSync(abs);
    return dirname(real) === dir ? real : null;
  };

  const listStrings = () => {
    const out = [];
    for (const name of readdirSync(dir).sort()) {
      const file = `data/he/${name}`;
      if (!isAllowedFile(file)) continue;
      const abs = fileFor(file);
      if (!abs) continue;
      for (const s of enumerateStrings(readFileSync(abs, "utf8"), file)) {
        out.push({ id: `${file}:${s.path}`, file, path: s.path, text: s.text, status: s.status });
      }
    }
    return out;
  };

  const readLog = () => {
    if (!existsSync(logPath)) return [];
    return readFileSync(logPath, "utf8")
      .split("\n")
      .filter(Boolean)
      .flatMap((l) => {
        try { return [JSON.parse(l)]; } catch { return []; }
      });
  };

  const writeAtomic = (abs, text) => {
    const tmp = join(dirname(abs), `.${basename(abs)}.he-edit-${process.pid}-${Date.now()}.tmp`);
    writeFileSync(tmp, text, "utf8");
    renameSync(tmp, abs);
  };

  const edit = (id, before, after, wrapper) => {
    const ref = parseId(id);
    if (!ref) return [400, { error: "Unknown text id." }];
    const abs = fileFor(ref.file);
    if (!abs) return [400, { error: "That file cannot be edited." }];
    if (typeof before !== "string" || typeof after !== "string") return [400, { error: "Missing text." }];
    const source = readFileSync(abs, "utf8");
    const r = applyEdit(source, ref.file, ref.path, before, after, wrapper);
    if (r.conflict) return [409, { error: "This text changed since the page loaded.", current: r.current }];
    if (r.error) return [400, { error: r.error }];
    if (r.source !== source) writeAtomic(abs, r.source);
    const entry = { time: new Date().toISOString(), file: ref.file, path: ref.path, before, after: r.text, status: r.status };
    appendFileSync(logPath, `${JSON.stringify(entry)}\n`, "utf8");
    return [200, { ok: true, id, status: r.status, text: r.text, entry }];
  };

  const handlers = {
    "GET /strings": () => [200, { strings: listStrings() }],
    "POST /save": (b) => edit(b.id, b.before, b.after, "ok"),
    "POST /revert": (b) => {
      const ref = parseId(b.id);
      if (!ref) return [400, { error: "Unknown text id." }];
      const current = listStrings().find((s) => s.id === b.id);
      if (!current) return [404, { error: "Text not found." }];
      const e = findRevert(readLog(), b.id, current.text);
      if (!e) return [404, { error: "Nothing to undo for this text." }];
      return edit(b.id, current.text, e.before, "draft");
    },
  };

  // One change at a time, so two quick saves cannot interleave on a file.
  let queue = Promise.resolve();

  return createServer((req, res) => {
    const origin = req.headers.origin;
    const send = (code, body) => {
      const headers = { "content-type": "application/json; charset=utf-8", vary: "Origin" };
      if (originAllowed(origin)) {
        headers["access-control-allow-origin"] = ALLOWED_ORIGIN;
        headers["access-control-allow-methods"] = "GET, POST, OPTIONS";
        headers["access-control-allow-headers"] = "content-type";
      }
      res.writeHead(code, headers);
      res.end(JSON.stringify(body));
    };
    if (!originAllowed(origin)) return send(403, { error: "Forbidden origin." });
    if (req.method === "OPTIONS") return send(204, {});
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    const handler = handlers[`${req.method} ${url.pathname}`];
    if (!handler) return send(404, { error: "Not found." });
    let size = 0;
    const chunks = [];
    req.on("data", (c) => {
      size += c.length;
      if (size > MAX_BODY) { send(413, { error: "Too large." }); req.destroy(); return; }
      chunks.push(c);
    });
    req.on("end", () => {
      if (size > MAX_BODY) return;
      queue = queue.then(() => {
        let body = {};
        if (req.method === "POST") {
          try { body = JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}"); } catch { return send(400, { error: "Bad JSON." }); }
          if (!body || typeof body !== "object") return send(400, { error: "Bad JSON." });
        }
        try {
          const [code, out] = handler(body);
          send(code, out);
        } catch (err) {
          send(500, { error: String(err?.message ?? err) });
        }
      });
    });
  });
}

function main() {
  const dataDir = resolve(ROOT, process.env.HE_EDIT_DATA_DIR || "data/he");
  const logPath = resolve(ROOT, process.env.HE_EDIT_LOG || "docs/plans/he-copy-deck/edits-log.jsonl");
  const port = Number(process.env.HE_EDIT_PORT || 3101);
  const server = createEditServer({ dataDir, logPath });
  server.listen(port, "127.0.0.1", () => {
    console.log(`[he-edit] helper on http://127.0.0.1:${port} editing ${dataDir.split(sep).slice(-3).join("/")}, log ${logPath.split(sep).slice(-2).join("/")}`);
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();

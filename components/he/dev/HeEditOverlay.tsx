"use client";

// Development-only copy editor for the Hebrew site. Yossi clicks a text on the
// page, edits it in a small panel, and the local edit helper
// (scripts/he-edit-server.mjs on 127.0.0.1:3101) writes it into data/he.
// Hot reload then shows the change. Loaded only by HeEditSlot, and only when
// NODE_ENV is "development" and NEXT_PUBLIC_HE_EDIT is "1": a production build
// never contains this file (checked by scripts/check-he-edit-absent.mjs).
//
// Interface text is English on purpose (a tool for the owner, never public).
// Styles are inline so Tailwind never picks up utilities from this file, and
// the corner control uses physical positions (bottom/right) for its fixed spot.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  countable,
  counts,
  hiddenKind,
  hiddenSiteStrings,
  hiddenStrings,
  indexByText,
  normalize,
  onPage,
  pickTargets,
  type EditString,
  type Region,
  type Targets,
} from "./editLogic";

const API = "http://127.0.0.1:3101";
const MARKER = "he-edit-overlay-marker";
const DOWN = "The edit helper is not running. Ask Vandam to start it.";
const ON_KEY = "he-edit-on";
const HISTORY_KEY = "he-edit-history";
const SKIP = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE", "HEAD", "TITLE", "svg"]);

type HistoryItem = { id: string; before: string; after: string; status: string; time: string; undone?: boolean };
type Editor = { targets: Targets; rect: DOMRect | null; mode: "all" | "only" };

const C = {
  draft: "#f59e0b",
  approved: "#22c55e",
  panel: "#111827",
  text: "#f9fafb",
  muted: "#9ca3af",
  line: "#374151",
  accent: "#d4a843",
};

const store = {
  get(key: string): string | null {
    try { return sessionStorage.getItem(key); } catch { return null; }
  },
  set(key: string, v: string) {
    try { sessionStorage.setItem(key, v); } catch { /* private mode: not remembered */ }
  },
};

async function api(path: string, body?: unknown) {
  const r = await fetch(API + path, {
    method: body ? "POST" : "GET",
    headers: body ? { "content-type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await r.json().catch(() => ({}));
  return { status: r.status, body: json };
}

const btn = (primary = false, disabled = false): React.CSSProperties => ({
  background: primary ? C.accent : "transparent",
  color: primary ? "#000" : C.text,
  border: `1px solid ${primary ? C.accent : C.line}`,
  borderRadius: 6,
  padding: "6px 10px",
  font: "600 13px/1.2 system-ui, sans-serif",
  cursor: disabled ? "not-allowed" : "pointer",
  opacity: disabled ? 0.5 : 1,
});

const shortPath = (s: EditString) => `${s.file.replace("data/he/", "")} > ${s.path}`;

export default function HeEditOverlay() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(true);
  const [strings, setStrings] = useState<EditString[] | null>(null);
  const [down, setDown] = useState(false);
  const [marks, setMarks] = useState<Map<Element, EditString[]>>(new Map());
  const [hover, setHover] = useState<{ rect: DOMRect; approved: boolean } | null>(null);
  const [editor, setEditor] = useState<Editor | null>(null);
  const [showHidden, setShowHidden] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [pathname, setPathname] = useState("/");

  // Session memory: edit mode defaults to ON; history lives for this tab.
  useEffect(() => {
    setOn(store.get(ON_KEY) !== "0");
    try { setHistory(JSON.parse(store.get(HISTORY_KEY) ?? "[]")); } catch { setHistory([]); }
  }, []);
  const toggle = () => {
    setOn((v) => {
      store.set(ON_KEY, v ? "0" : "1");
      return !v;
    });
    setHover(null);
    setEditor(null);
  };
  const pushHistory = (items: HistoryItem[]) => {
    setHistory((h) => {
      const next = [...items, ...h].slice(0, 20);
      store.set(HISTORY_KEY, JSON.stringify(next));
      return next;
    });
  };

  const load = useCallback(async () => {
    try {
      const r = await api("/strings");
      if (r.status !== 200) throw new Error(String(r.status));
      const next: EditString[] = r.body.strings;
      // Keep the same array when nothing changed, so the page is not re-scanned for nothing.
      setStrings((prev) => (prev && JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
      setDown(false);
    } catch {
      setDown(true);
    }
  }, []);

  const index = useMemo(() => indexByText(strings ?? []), [strings]);

  // Mark every visible element whose own text is exactly a known string,
  // preferring the smallest such element.
  const scan = useCallback(() => {
    setPathname(window.location.pathname);
    const found = new Map<Element, EditString[]>();
    if (!index.size) return setMarks(found);
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT, {
      acceptNode: (n) => {
        const el = n as Element;
        if (SKIP.has(el.tagName) || el === rootRef.current) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const el = n as Element;
      const t = normalize(el.textContent ?? "");
      if (!t) continue;
      const list = index.get(t);
      if (!list) continue;
      const r = el.getBoundingClientRect();
      if (r.width <= 1 || r.height <= 1) continue;
      if (getComputedStyle(el).visibility === "hidden") continue;
      found.set(el, list);
    }
    // Drop an element when a smaller marked element inside it says the same.
    for (const el of [...found.keys()]) {
      for (let p = el.parentElement; p; p = p.parentElement) if (found.has(p)) found.delete(p);
    }
    setMarks(found);
  }, [index]);

  useEffect(() => {
    load();
    const t = setInterval(() => { if (document.visibilityState === "visible") load(); }, 15000);
    return () => clearInterval(t);
  }, [load]);

  // Re-scan after hot reload, navigation and any page change (not our own DOM).
  useEffect(() => {
    scan();
    let timer: ReturnType<typeof setTimeout> | undefined;
    let lastPath = window.location.pathname;
    const mo = new MutationObserver((records) => {
      if (records.every((r) => rootRef.current?.contains(r.target))) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (window.location.pathname !== lastPath) {
          lastPath = window.location.pathname;
          setShowHidden(false);
        }
        // A hot reload may mean the files changed: refresh the list too.
        load();
        scan();
      }, 400);
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
    return () => { mo.disconnect(); clearTimeout(timer); };
  }, [scan, load]);

  const markedAncestor = useCallback(
    (target: EventTarget | null): Element | null => {
      let el = target instanceof Element ? target : null;
      if (el && rootRef.current?.contains(el)) return null;
      for (; el; el = el.parentElement) if (marks.has(el)) return el;
      return null;
    },
    [marks],
  );

  const open = useCallback(
    (el: Element) => {
      const list = marks.get(el) ?? [];
      const region: Region = el.closest("footer") ? "footer" : el.closest("main") ? "main" : "outside";
      const targets = pickTargets(list, window.location.pathname, region);
      setEditor({ targets, rect: el.getBoundingClientRect(), mode: "all" });
      setShowHidden(false);
    },
    [marks],
  );

  // While edit mode is on, a click on a marked text opens the editor and does
  // not reach the link or button around it. Off: no listeners at all.
  useEffect(() => {
    if (!on || down) return;
    const onMove = (e: PointerEvent) => {
      const el = markedAncestor(e.target);
      if (!el) return setHover(null);
      const list = marks.get(el) ?? [];
      setHover({ rect: el.getBoundingClientRect(), approved: list.every((s) => s.status === "approved") });
    };
    const onClick = (e: MouseEvent) => {
      const el = markedAncestor(e.target);
      if (!el) return;
      e.preventDefault();
      e.stopPropagation();
      open(el);
    };
    const clear = () => setHover(null);
    window.addEventListener("pointermove", onMove, true);
    window.addEventListener("click", onClick, true);
    window.addEventListener("scroll", clear, true);
    return () => {
      window.removeEventListener("pointermove", onMove, true);
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("scroll", clear, true);
    };
  }, [on, down, marks, markedAncestor, open]);

  const visibleTexts = useMemo(() => new Set([...marks.keys()].map((el) => normalize(el.textContent ?? ""))), [marks]);
  const hidden = useMemo(() => {
    if (!strings) return [];
    return [...hiddenStrings(strings, pathname, visibleTexts), ...hiddenSiteStrings(strings, visibleTexts)];
  }, [strings, pathname, visibleTexts]);
  const c = counts(strings ?? []);
  const pageVisible = useMemo(
    () => (strings ? countable(strings).filter((s) => onPage(s, pathname) && visibleTexts.has(normalize(s.text))).length : 0),
    [strings, pathname, visibleTexts],
  );

  return (
    <div
      ref={rootRef}
      data-he-edit={MARKER}
      // Read by checks: marked elements, page strings shown, hidden strings listed.
      data-marked={marks.size}
      data-page-visible={pageVisible}
      data-hidden={hidden.length}
      dir="ltr" lang="en" style={{ font: "14px/1.4 system-ui, sans-serif" }}>
      {on && hover && !down ? (
        <div
          aria-hidden
          style={{
            position: "fixed",
            top: hover.rect.top - 3,
            left: hover.rect.left - 3,
            width: hover.rect.width + 6,
            height: hover.rect.height + 6,
            outline: `2px solid ${hover.approved ? C.approved : C.draft}`,
            borderRadius: 4,
            pointerEvents: "none",
            zIndex: 2147483000,
          }}
        />
      ) : null}

      <Control
        on={on}
        down={down}
        approved={c.approved}
        total={c.total}
        hiddenCount={hidden.length}
        historyCount={history.length}
        onToggle={toggle}
        onHidden={() => { setShowHidden((v) => !v); setShowHistory(false); setEditor(null); }}
        onHistory={() => { setShowHistory((v) => !v); setShowHidden(false); }}
      />

      {on && !down && showHidden ? (
        <HiddenList
          items={hidden}
          onClose={() => setShowHidden(false)}
          onEdit={(s) => setEditor({ targets: { all: [s], only: s }, rect: null, mode: "only" })}
        />
      ) : null}

      {showHistory ? (
        <HistoryList
          items={history}
          strings={strings ?? []}
          onClose={() => setShowHistory(false)}
          onUndo={async (item) => {
            try {
              const r = await api("/revert", { id: item.id });
              if (r.status !== 200) return r.body.error ?? "Could not undo.";
              setHistory((h) => {
                const next = h.map((x) => (x === item ? { ...x, undone: true } : x));
                store.set(HISTORY_KEY, JSON.stringify(next));
                return next;
              });
              await load();
              return null;
            } catch {
              setDown(true);
              return DOWN;
            }
          }}
        />
      ) : null}

      {on && !down && editor ? (
        <EditorPanel
          key={editor.targets.all.map((s) => s.id).join("|")}
          editor={editor}
          setMode={(mode) => setEditor({ ...editor, mode })}
          onClose={() => setEditor(null)}
          onDown={() => setDown(true)}
          onSaved={async (items) => {
            pushHistory(items);
            await load();
            // Hot reload can lag badly on a busy machine. If the new text is
            // not on the page a few seconds after a save, reload the page so
            // the owner always sees what he saved.
            const changed = items.filter((i) => i.after && i.after !== i.before);
            if (changed.length) {
              window.setTimeout(() => {
                const squash = (t: string) => t.replace(/\s+/g, " ");
                const page = squash(document.body.textContent ?? "") + " " + squash(document.title);
                if (!changed.some((i) => page.includes(squash(i.after)))) window.location.reload();
              }, 3000);
            }
          }}
          reload={load}
        />
      ) : null}
    </div>
  );
}

function Control(p: {
  on: boolean;
  down: boolean;
  approved: number;
  total: number;
  hiddenCount: number;
  historyCount: number;
  onToggle: () => void;
  onHidden: () => void;
  onHistory: () => void;
}) {
  const [wide, setWide] = useState(true);
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sm = window.matchMedia("(max-width: 639px)");
    const f = () => { setWide(mq.matches); setPhone(sm.matches); };
    f();
    mq.addEventListener("change", f);
    sm.addEventListener("change", f);
    return () => { mq.removeEventListener("change", f); sm.removeEventListener("change", f); };
  }, []);
  return (
    <div
      role="region"
      aria-label="Text editor controls"
      style={{
        position: "fixed",
        // Right corner: next dev puts its own indicator in the bottom-left one.
        right: 12,
        // Above the mobile booking bar (under 1024px wide), never over the banner or header.
        bottom: wide ? 16 : "calc(84px + env(safe-area-inset-bottom))",
        zIndex: 2147483001,
        background: C.panel,
        color: C.text,
        border: `1px solid ${C.line}`,
        borderRadius: 10,
        padding: phone ? 6 : 8,
        display: "flex",
        flexWrap: "wrap",
        gap: 6,
        alignItems: "center",
        maxWidth: "calc(100vw - 24px)",
        boxShadow: "0 6px 24px rgba(0,0,0,.35)",
      }}
    >
      {p.down ? (
        <span style={{ padding: "4px 6px" }}>{DOWN}</span>
      ) : (
        <>
          <button
            type="button"
            aria-pressed={p.on}
            onClick={p.onToggle}
            style={p.on ? btn(true) : { ...btn(false), background: "#b91c1c", color: "#fff", fontWeight: 700, fontSize: 14, padding: "8px 12px" }}
          >
            {p.on ? "Edit text: on" : "Editing is OFF. Click here to edit text"}
          </button>
          <span style={{ color: C.muted, padding: "0 4px" }}>
            {phone ? `${p.approved}/${p.total} approved` : `Approved ${p.approved} of ${p.total}`}
          </span>
          {p.on ? (
            <button type="button" onClick={p.onHidden} style={btn()} aria-label={`Hidden texts on this page (${p.hiddenCount})`}>
              {phone ? `Hidden (${p.hiddenCount})` : `Hidden texts on this page (${p.hiddenCount})`}
            </button>
          ) : null}
          <button type="button" onClick={p.onHistory} style={btn()} aria-label={`What changed (${p.historyCount})`}>
            {phone ? `Changes (${p.historyCount})` : `What changed (${p.historyCount})`}
          </button>
        </>
      )}
    </div>
  );
}

const panelBase: React.CSSProperties = {
  position: "fixed",
  zIndex: 2147483002,
  background: C.panel,
  color: C.text,
  border: `1px solid ${C.line}`,
  borderRadius: 10,
  padding: 12,
  boxShadow: "0 10px 40px rgba(0,0,0,.45)",
  maxHeight: "70vh",
  overflowY: "auto",
};

function sidePanel(): React.CSSProperties {
  const narrow = typeof window !== "undefined" && window.innerWidth < 640;
  return narrow
    ? { ...panelBase, left: 8, right: 8, top: 8 }
    : { ...panelBase, left: 12, top: 80, width: 460 };
}

function EditorPanel(p: {
  editor: Editor;
  setMode: (m: "all" | "only") => void;
  onClose: () => void;
  onDown: () => void;
  onSaved: (items: HistoryItem[]) => Promise<void>;
  reload: () => Promise<void>;
}) {
  const { targets, rect, mode } = p.editor;
  const first = targets.only ?? targets.all[0];
  const [text, setText] = useState(first?.text ?? "");
  const [base, setBase] = useState(first?.text ?? "");
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const area = useRef<HTMLTextAreaElement>(null);
  useEffect(() => { area.current?.focus(); }, []);

  const chosen = mode === "only" && targets.only ? [targets.only] : targets.all;
  const allApproved = chosen.every((s) => s.status === "approved");

  const style = useMemo<React.CSSProperties>(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (vw < 640 || !rect) return sidePanel();
    const width = Math.min(480, vw - 24);
    const left = Math.max(12, Math.min(rect.left, vw - width - 12));
    const below = rect.bottom + 8;
    const top = below + 320 < vh ? below : Math.max(12, rect.top - 330);
    return { ...panelBase, left, top, width };
  }, [rect]);

  const save = async (after: string) => {
    if (busy) return;
    setBusy(true);
    setMsg(null);
    const done: HistoryItem[] = [];
    try {
      for (const s of chosen) {
        const r = await api("/save", { id: s.id, before: s.id === first?.id ? base : s.text, after });
        if (r.status === 409) {
          setText(r.body.current ?? "");
          setBase(r.body.current ?? "");
          setMsg("This text was changed somewhere else since the page loaded. The newest version is in the box now. Check it and try again.");
          await p.reload();
          if (done.length) await p.onSaved(done);
          return;
        }
        if (r.status !== 200) {
          setMsg(r.body.error ?? "Could not save.");
          if (done.length) await p.onSaved(done);
          return;
        }
        done.push({ id: s.id, before: s.text, after: r.body.text, status: r.body.status, time: new Date().toISOString() });
      }
      await p.onSaved(done);
      setMsg(done.every((d) => d.status === "approved") ? "Approved" : done.some((d) => d.status === "removed") ? "Removed from the page" : "Saved");
      setTimeout(p.onClose, 900);
    } catch {
      p.onDown();
    } finally {
      setBusy(false);
    }
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") { e.preventDefault(); p.onClose(); }
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); save(text); }
  };

  if (!first) return null;
  const kind = hiddenKind(chosen[0]?.path ?? first.path);
  return (
    <div role="dialog" aria-label="Edit text" onKeyDown={onKey} style={style}>
      <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8, flexWrap: "wrap" }}>
        <span
          style={{
            background: allApproved ? C.approved : C.draft,
            color: "#000",
            borderRadius: 999,
            padding: "1px 8px",
            fontWeight: 700,
            fontSize: 12,
          }}
        >
          {allApproved ? "Approved" : "Draft"}
        </span>
        {chosen.length === 1 && kind ? <span style={{ color: C.muted, fontSize: 12 }}>{kind}</span> : null}
        {chosen.length === 1 ? (
          <span style={{ color: C.muted, fontSize: 11, marginLeft: "auto" }}>{shortPath(chosen[0])}</span>
        ) : null}
      </div>

      {targets.all.length > 1 ? (
        <fieldset style={{ border: `1px solid ${C.line}`, borderRadius: 8, padding: "6px 10px", margin: "0 0 8px" }}>
          <legend style={{ padding: "0 4px" }}>This text appears in {targets.all.length} places</legend>
          <label style={{ display: "block" }}>
            <input type="radio" name="he-edit-mode" checked={mode === "all"} onChange={() => p.setMode("all")} /> Change all{" "}
            {targets.all.length}
          </label>
          <label style={{ display: "block", opacity: targets.only ? 1 : 0.5 }}>
            <input
              type="radio"
              name="he-edit-mode"
              disabled={!targets.only}
              checked={mode === "only"}
              onChange={() => p.setMode("only")}
            />{" "}
            Only this one
          </label>
          <details style={{ color: C.muted, fontSize: 12 }}>
            <summary style={{ cursor: "pointer" }}>Where</summary>
            {targets.all.map((s) => (
              <div key={s.id}>
                {shortPath(s)}
                {hiddenKind(s.path) ? ` (${hiddenKind(s.path)})` : ""}
                {s.id === targets.only?.id ? " : the one you clicked" : ""}
              </div>
            ))}
          </details>
          {!targets.only && targets.reason ? (
            <div style={{ color: C.muted, fontSize: 12 }}>Only this one is not available: {targets.reason}</div>
          ) : null}
        </fieldset>
      ) : null}

      <textarea
        ref={area}
        dir="rtl"
        lang="he"
        value={text}
        rows={Math.min(8, Math.max(3, Math.ceil(text.length / 50)))}
        onChange={(e) => setText(e.target.value)}
        style={{
          width: "100%",
          boxSizing: "border-box",
          background: "#fff",
          color: "#000",
          border: `1px solid ${C.line}`,
          borderRadius: 6,
          padding: 8,
          font: "16px/1.5 Heebo, system-ui, sans-serif",
          resize: "vertical",
        }}
      />
      <div style={{ color: C.muted, fontSize: 12, margin: "4px 0 8px" }}>
        Empty the box and save to remove this text from the site. Cmd+Enter saves, Esc cancels.
      </div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button type="button" disabled={busy} onClick={() => save(text)} style={btn(true, busy)}>
          Save
        </button>
        <button
          type="button"
          disabled={busy || allApproved || text !== base}
          title={text !== base ? "You changed the text: use Save" : undefined}
          onClick={() => save(base)}
          style={btn(false, busy || allApproved || text !== base)}
        >
          Approve as is
        </button>
        <button type="button" onClick={p.onClose} style={btn()}>
          Cancel
        </button>
      </div>
      {msg ? <div role="status" style={{ marginTop: 8, color: msg === "Saved" || msg === "Approved" ? C.approved : C.text }}>{msg}</div> : null}
    </div>
  );
}

function HiddenList(p: { items: EditString[]; onClose: () => void; onEdit: (s: EditString) => void }) {
  return (
    <div role="dialog" aria-label="Hidden texts on this page" style={sidePanel()}>
      <div style={{ display: "flex", alignItems: "center", marginBottom: 8 }}>
        <strong>Hidden texts on this page</strong>
        <button type="button" onClick={p.onClose} style={{ ...btn(), marginLeft: "auto" }}>
          Close
        </button>
      </div>
      <p style={{ color: C.muted, fontSize: 12, margin: "0 0 8px" }}>
        Text this page uses that is not shown as text you can click: image descriptions, the browser tab title, the
        search description, labels read only by screen readers, and text shown only in some situations.
      </p>
      {p.items.length === 0 ? <p>None.</p> : null}
      <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {p.items.map((s) => (
          <li key={s.id} style={{ borderTop: `1px solid ${C.line}`, padding: "6px 0", display: "flex", gap: 8, alignItems: "flex-start" }}>
            <span style={{ width: 8, height: 8, borderRadius: 8, marginTop: 6, flex: "none", background: s.status === "approved" ? C.approved : C.draft }} />
            <span style={{ flex: 1, minWidth: 0 }}>
              <span style={{ color: C.muted, fontSize: 12, display: "block" }}>
                {hiddenKind(s.path) ?? "not shown as clickable text"} . {shortPath(s)}
              </span>
              <span dir="rtl" lang="he" style={{ display: "block", overflowWrap: "anywhere" }}>{s.text}</span>
            </span>
            <button type="button" onClick={() => p.onEdit(s)} style={btn()}>
              Edit
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function HistoryList(p: {
  items: HistoryItem[];
  strings: EditString[];
  onClose: () => void;
  onUndo: (item: HistoryItem) => Promise<string | null>;
}) {
  const [err, setErr] = useState<string | null>(null);
  return (
    <div role="dialog" aria-label="What changed" style={sidePanel()}>
      <div style={{ display: "flex", alignItems: "center", marginBottom: 8 }}>
        <strong>What changed (this session, last 20)</strong>
        <button type="button" onClick={p.onClose} style={{ ...btn(), marginLeft: "auto" }}>
          Close
        </button>
      </div>
      {err ? <p role="status">{err}</p> : null}
      {p.items.length === 0 ? <p>Nothing yet.</p> : null}
      <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {p.items.map((h, i) => {
          const current = p.strings.find((s) => s.id === h.id);
          const canUndo = !h.undone && current?.text === h.after;
          return (
            <li key={`${h.id}-${h.time}-${i}`} style={{ borderTop: `1px solid ${C.line}`, padding: "6px 0" }}>
              <div style={{ color: C.muted, fontSize: 12 }}>
                {h.undone ? "undone" : h.status} . {h.id.replace("data/he/", "")}
              </div>
              {/* <del> strikes the old text through by default. A style naming the
                  decoration would make Tailwind add a utility to the site CSS. */}
              <del dir="rtl" lang="he" style={{ display: "block", color: C.muted, overflowWrap: "anywhere" }}>{h.before || "(empty)"}</del>
              <div dir="rtl" lang="he" style={{ overflowWrap: "anywhere" }}>{h.after || "(removed)"}</div>
              <button
                type="button"
                disabled={!canUndo}
                title={canUndo ? "Put the old text back, as a draft" : "Already undone, or changed again since"}
                onClick={async () => setErr(await p.onUndo(h))}
                style={{ ...btn(false, !canUndo), marginTop: 4 }}
              >
                Undo
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

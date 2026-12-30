"use client";

import { THANKS_AGENT_KEY } from "@/components/he/ThanksBody";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { resolveAgent, type Agent } from "@/data/he/agents";
import { heBooking } from "@/data/he/booking";
import { EMAIL_RE, HE_HONEYPOT_FIELD, HE_MIN_FILL_MS } from "@/lib/contact";
import { agentOrderClass } from "@/lib/he/agentOrder";
import { useAgentOrder } from "@/components/he/useAgentOrder";

type FieldName = keyof typeof heBooking.form.fields;
type Values = Record<FieldName, string>;
/** "agent" is the required choice of agent at the top of the form. */
type ErrorKey = FieldName | "agent";
type Errors = Partial<Record<ErrorKey, string>>;
type Status = "idle" | "submitting" | "failed";

const EMPTY: Values = {
  name: "",
  organisation: "",
  phone: "",
  email: "",
  eventDate: "",
  eventLocation: "",
  audienceSize: "",
  message: "",
};
// Email is required since 2026-12-08 (owner).
const REQUIRED: FieldName[] = ["name", "organisation", "phone", "email"];
const ORDER: ErrorKey[] = ["agent", "name", "organisation", "phone", "email", "eventDate", "eventLocation", "audienceSize", "message"];
/** The name of the agent radio group, and the field the server reads. */
export const AGENT_FIELD = "agentTag";

const inputStyles =
  "w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-brand-text placeholder:text-brand-text-secondary/70 focus:outline-hidden focus:border-brand-gold-light focus:ring-2 focus:ring-brand-gold-light transition";
const labelStyles = "block text-sm font-medium text-brand-text-secondary mb-2";

export function validateHeForm(v: Values, agentTag: string): Errors {
  const e = heBooking.form.errors;
  const errs: Errors = {};
  if (!resolveAgent(agentTag)) errs.agent = heBooking.form.agentChoice.error;
  for (const f of REQUIRED) if (!v[f].trim()) errs[f] = e.required;
  if (v.email.trim() && !EMAIL_RE.test(v.email.trim())) errs.email = e.invalidEmail;
  return errs;
}

/** The one line above the fields when validation fails. Announced once
 *  (role="alert"); the per-field messages are not alerts of their own. */
export function errorSummaryText(count: number): string {
  const e = heBooking.form.errors;
  return count === 1 ? e.summaryOne : e.summaryMany.replace("{count}", String(count));
}

/** Waits out what is left of the minimum fill time, so a person who submits
 *  fast is never under the server's threshold and never silently dropped. The
 *  server rule stays; this only makes sure a person always passes it. */
export async function waitForMinimumFill(renderedAt: number | null): Promise<void> {
  const wait = HE_MIN_FILL_MS - (Date.now() - (renderedAt ?? Date.now()));
  if (wait > 0) await new Promise((r) => setTimeout(r, wait));
}

/** The summary for one submit attempt. Keyed by the attempt, so a second
 *  failed submit with the same count remounts the alert and is announced again. */
export function errorSummaryFor(attempt: number, count: number) {
  return count > 0 ? <ErrorSummary key={attempt} count={count} /> : null;
}

export function ErrorSummary({ count }: { count: number }) {
  return (
    <p id="form-error-summary" role="alert" className="mb-6 rounded-lg border border-red-400/60 px-4 py-3 text-red-300">
      {errorSummaryText(count)}
    </p>
  );
}

/** A field's message, tied to its input by aria-describedby. Not an alert. */
export function FieldError({ id, children }: { id: string; children: string }) {
  return (
    <p id={id} className="text-red-400 text-sm mt-1">
      {children}
    </p>
  );
}

/**
 * The required choice of agent: a fieldset of two radios, in the cards' order,
 * none selected until the visitor picks one. The
 * fieldset is a required radiogroup, aria-invalid while it has an error (radios
 * themselves do not support aria-invalid); each radio stays natively required.
 * The error message is tied by aria-describedby to the group and to each
 * radio, so it is read when a radio takes focus.
 */
export function AgentChoice({
  list,
  selected,
  error,
  onSelect,
}: {
  list: Agent[];
  selected: string;
  error?: string;
  onSelect: (tag: string) => void;
}) {
  const c = heBooking.form.agentChoice;
  const errId = "agent-choice-error";
  return (
    <fieldset
      data-agent-choice
      role="radiogroup"
      aria-required="true"
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? errId : undefined}
      className="mb-8"
    >
      <legend className="text-sm font-medium text-brand-text-secondary mb-2">
        {c.legend}
        <span aria-hidden="true" className="text-brand-gold ms-1">*</span>
      </legend>
      <div className="flex flex-col sm:flex-row gap-3">
        {list.map((agent) => (
          <label
            key={agent.tag}
            data-agent-option={agent.tag}
            className={`flex flex-1 items-center gap-3 min-h-[44px] rounded-lg border border-white/10 bg-white/5 px-4 py-2 cursor-pointer text-brand-text has-[:checked]:border-brand-gold-light has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-gold-light ${agentOrderClass(agent)}`.trim()}
          >
            <input
              type="radio"
              name={AGENT_FIELD}
              value={agent.tag}
              checked={selected === agent.tag}
              onChange={() => onSelect(agent.tag)}
              required
              aria-describedby={error ? errId : undefined}
              className="w-5 h-5 accent-brand-gold"
            />
            {agent.nameHe}
          </label>
        ))}
      </div>
      {error ? <FieldError id={errId}>{error}</FieldError> : null}
    </fieldset>
  );
}

/** Hidden trap for bots: off-screen (logical inset, not display:none, which
 *  some bots skip), out of the tab order and hidden from assistive tech. */
export function Honeypot({ value, onChange }: { value: string; onChange: (e: ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div aria-hidden="true" data-honeypot className="absolute -start-[10000px] top-auto w-px h-px overflow-hidden">
      <label htmlFor={HE_HONEYPOT_FIELD}>{heBooking.form.honeypotLabel}</label>
      <input
        id={HE_HONEYPOT_FIELD}
        name={HE_HONEYPOT_FIELD}
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={onChange}
      />
    </div>
  );
}

export default function HeBookingForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [summaryCount, setSummaryCount] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [trap, setTrap] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  // When the form appeared in the browser, sent with the submit time (both from
  // the browser's clock) so the server can drop submissions under 3 seconds.
  const renderedAt = useRef<number | null>(null);
  useEffect(() => {
    renderedAt.current = Date.now();
  }, []);
  const f = heBooking.form;

  // Both agents in this visit's order (the cards above use the same order).
  const list = useAgentOrder();
  // The visitor's own pick; null until they choose. There is no default and
  // nothing preselects it: the address (any query string) is never read
  // (owner, 2026-11-28: the visitor chooses once on the site).
  const [picked, setPicked] = useState<string | null>(null);
  const agentTag = resolveAgent(picked)?.tag ?? "";

  function onChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setValues((p) => ({ ...p, [name]: value }));
    if (errors[name as FieldName]) setErrors((p) => ({ ...p, [name]: undefined }));
  }

  function onSelectAgent(tag: string) {
    setPicked(tag);
    if (errors.agent) setErrors((p) => ({ ...p, agent: undefined }));
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    setAttempt((a) => a + 1);
    const errs = validateHeForm(values, agentTag);
    setErrors(errs);
    const first = ORDER.find((k) => errs[k]);
    setSummaryCount(Object.values(errs).filter(Boolean).length);
    if (first) {
      // The agent group focuses its first radio, which is first in DOM order.
      const focusName = first === "agent" ? AGENT_FIELD : first;
      formRef.current?.querySelector<HTMLElement>(`[name="${focusName}"]`)?.focus();
      return;
    }
    setStatus("submitting");
    try {
      // The button shows its sending state while this waits.
      await waitForMinimumFill(renderedAt.current);
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          site: "he",
          [AGENT_FIELD]: agentTag,
          [HE_HONEYPOT_FIELD]: trap,
          formRenderedAt: renderedAt.current,
          formSubmittedAt: Date.now(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        // The thank-you page names the chosen agency (owner, 2026-12-30).
        try {
          sessionStorage.setItem(THANKS_AGENT_KEY, agentTag);
        } catch {
          // Storage blocked: the thank-you page falls back to its general line.
        }
        window.location.href = "/toda";
        return;
      }
      setStatus("failed");
    } catch {
      setStatus("failed");
    }
  }

  const field = (name: FieldName, opts: { type?: string; ltr?: boolean; area?: boolean; autoComplete?: string; inputMode?: "tel" | "email" } = {}) => {
    const required = REQUIRED.includes(name);
    const meta = f.fields[name];
    const err = errors[name];
    const errId = `${name}-error`;
    const common = {
      id: name,
      name,
      value: values[name],
      onChange,
      placeholder: meta.placeholder || undefined,
      required,
      "aria-required": required ? true : undefined,
      "aria-invalid": err ? true : undefined,
      "aria-describedby": err ? errId : undefined,
      autoComplete: opts.autoComplete,
    };
    const cls = `${inputStyles}${opts.ltr ? " text-end" : ""}`;
    return (
      <div className={opts.area ? "md:col-span-2" : undefined}>
        <label htmlFor={name} className={labelStyles}>
          {meta.label}
          {required ? (
            <span aria-hidden="true" className="text-brand-gold ms-1">*</span>
          ) : f.optionalMark ? (
            <span className="ms-2 text-xs font-normal text-brand-text-secondary/70">({f.optionalMark})</span>
          ) : null}
        </label>
        {opts.area ? (
          <textarea {...common} rows={5} className={cls} />
        ) : (
          <input {...common} type={opts.type ?? "text"} inputMode={opts.inputMode} dir={opts.ltr ? "ltr" : undefined} className={cls} />
        )}
        {err ? <FieldError id={errId}>{err}</FieldError> : null}
      </div>
    );
  };

  return (
    // #tofes: the target of the link above the cards and of the mobile bar. The
    // scroll margin clears the sticky draft banner (--he-banner-h) and the
    // 70px sticky header, plus 1rem of air.
    <div id="tofes" className="scroll-mt-[calc(var(--he-banner-h,0px)+70px+1rem)]">
      {/* How a quote works: what the fee depends on. No reply time. */}
      {heBooking.quoteNote ? (
        <p data-quote-note className="mb-8 text-lg leading-relaxed text-brand-text-secondary">{heBooking.quoteNote}</p>
      ) : null}
      {/* The form cannot send without JavaScript; both agents' details are above. */}
      {heBooking.noscript ? (
        <noscript>
          <p className="mb-8 rounded-2xl border border-brand-gold/30 px-5 py-4 text-brand-text-secondary">{heBooking.noscript}</p>
        </noscript>
      ) : null}
      <form ref={formRef} method="post" onSubmit={onSubmit} noValidate aria-label={f.ariaLabel} className="relative">
        {/* Hidden from view at the owner's request (2026-12-06); kept for screen readers, as accessibility rules expect the asterisk to be explained. */}
        <p className="sr-only">{f.requiredNote}</p>
        {errorSummaryFor(attempt, summaryCount)}
        <Honeypot value={trap} onChange={(e) => setTrap(e.target.value)} />
        <AgentChoice list={list} selected={agentTag} error={errors.agent} onSelect={onSelectAgent} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {field("name", { autoComplete: "name" })}
          {field("organisation", { autoComplete: "organization" })}
          {field("phone", { type: "tel", ltr: true, autoComplete: "tel", inputMode: "tel" })}
          {field("email", { type: "email", ltr: true, autoComplete: "email", inputMode: "email" })}
          {field("eventDate")}
          {field("eventLocation")}
          {field("audienceSize")}
          {field("message", { area: true })}
        </div>
        {status === "failed" ? (
          <p role="alert" className="mt-6 text-red-400">
            {f.errors.submitFailed}
          </p>
        ) : null}
        <button
          type="submit"
          disabled={status === "submitting"}
          className="mt-8 rounded-full bg-brand-gold text-black font-semibold px-8 py-4 min-h-[44px] hover:bg-brand-gold-light transition disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === "submitting" ? f.sending : f.submit}
        </button>
      </form>
    </div>
  );
}

// Hebrew behaviour of POST /api/contact, with Resend mocked. No email is sent.
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { NextRequest } from "next/server";

const sendMock = vi.fn();
vi.mock("resend", () => ({
  Resend: class {
    emails = { send: (...a: unknown[]) => sendMock(...a) };
  },
}));

// A real person: the hidden field is empty and the form took 4 seconds.
const he = { site: "he", name: "דנה כהן", organisation: "אקמה", phone: "050-1234567", email: "dana@example.com", agentTag: "rafi", hp_x: "", formRenderedAt: 1_000_000, formSubmittedAt: 1_004_000 };

async function post(body: unknown) {
  const { POST } = await import("@/app/api/contact/route");
  const res = await POST(new NextRequest("http://localhost/api/contact", { method: "POST", body: JSON.stringify(body) }));
  return { status: res.status, json: await res.json() };
}

describe("Hebrew POST /api/contact", () => {
  beforeEach(() => {
    sendMock.mockReset();
    sendMock.mockResolvedValue({ error: null });
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => vi.restoreAllMocks());

  it("sends to the owner and the chosen agent, with the [IL] [GILAT] subject and an rtl body", async () => {
    expect(await post({ ...he, agentTag: "gilat" })).toEqual({ status: 200, json: { success: true } });
    const arg = sendMock.mock.calls[0][0];
    // Owner, 2026-12-08: enquiries go to the chosen agent too.
    const { agents: all } = await import("@/data/he/agents");
    expect(arg.to).toEqual([all.find((a) => a.tag === "gilat")!.email]);
    expect(arg.cc).toEqual(["ghinsberg@gmail.com"]);
    expect(arg.from).toBe("Yossi Ghinsberg <hello@yossighinsberg.com>");
    expect(arg.subject).toMatch(/^\[IL\] \[GILAT\] /);
    expect(arg.html).toContain('dir="rtl"');
  });

  it("a missing agent choice is a 400 and nothing is sent", async () => {
    for (const tag of [undefined, "", "  "]) {
      expect(await post({ ...he, agentTag: tag })).toEqual({ status: 400, json: { error: "Missing required fields" } });
    }
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("an unknown agent tag is a 400 and nothing is sent (no fallback to either agent)", async () => {
    for (const tag of ["nobody", "<script>"]) {
      expect(await post({ ...he, agentTag: tag })).toEqual({ status: 400, json: { error: "Invalid agent" } });
    }
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("the subject and the email follow the chosen agent", async () => {
    for (const [tag, other] of [["rafi", "gilat"], ["gilat", "rafi"]] as const) {
      sendMock.mockClear();
      expect((await post({ ...he, agentTag: tag })).status).toBe(200);
      const arg = sendMock.mock.calls[0][0];
      expect(arg.subject).toMatch(new RegExp(`^\\[IL\\] \\[${tag.toUpperCase()}\\] `));
      const { agents } = await import("@/data/he/agents");
      // Owner, 2026-12-08: enquiries go to the chosen agent too.
      expect(arg.to).toEqual([agents.find((a) => a.tag === tag)!.email]);
      expect(arg.cc).toEqual(["ghinsberg@gmail.com"]);
      expect(arg.html).toContain(agents.find((a) => a.tag === tag)!.nameHe);
      expect(arg.html).not.toContain(agents.find((a) => a.tag === other)!.nameHe);
    }
  });

  // Owner, 2026-12-08: email is required.
  it("replyTo is always the visitor's email; no email is a 400 and nothing is sent", async () => {
    await post({ ...he, email: "d@example.com" });
    expect(sendMock.mock.calls[0][0].replyTo).toBe("d@example.com");
    sendMock.mockClear();
    expect(await post({ ...he, email: "" })).toEqual({ status: 400, json: { error: "Missing required fields" } });
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("ignores any recipient the request tries to supply", async () => {
    await post({ ...he, agentTag: "gilat", agentEmail: "evil@x.com", to: ["evil@x.com"], recipient: "evil@x.com", cc: "evil@x.com", bcc: "evil@x.com" });
    const arg = sendMock.mock.calls[0][0];
    // Owner, 2026-12-08: enquiries go to the chosen agent too.
    const { agents: all } = await import("@/data/he/agents");
    expect(arg.to).toEqual([all.find((a) => a.tag === "gilat")!.email]);
    expect(arg.cc).toEqual(["ghinsberg@gmail.com"]);
    expect(JSON.stringify(arg)).not.toContain("evil@x.com");
  });

  it("validation: phone and email required, budget not, bad email rejected, nothing sent", async () => {
    expect(await post({ ...he, phone: "" })).toEqual({ status: 400, json: { error: "Missing required fields" } });
    expect(await post({ ...he, email: "" })).toEqual({ status: 400, json: { error: "Missing required fields" } });
    expect(await post({ ...he, email: "nope" })).toEqual({ status: 400, json: { error: "Invalid email address" } });
    expect(sendMock).not.toHaveBeenCalled();
    expect((await post({ ...he })).status).toBe(200);
  });

  it("escapes markup in the email body", async () => {
    await post({ ...he, name: "<script>x</script>", message: "<img src=x>" });
    const html = sendMock.mock.calls[0][0].html as string;
    expect(html).not.toContain("<script>");
    expect(html).not.toContain("<img");
  });

  it("a Resend error is a 500 Failed to send email", async () => {
    sendMock.mockResolvedValue({ error: { message: "x" } });
    expect(await post(he)).toEqual({ status: 500, json: { error: "Failed to send email" } });
  });

  describe("spam protection (Hebrew path only)", () => {
    it("a filled honeypot gets 200 success and no email", async () => {
      expect(await post({ ...he, hp_x: "http://spam.example" })).toEqual({ status: 200, json: { success: true } });
      expect(sendMock).not.toHaveBeenCalled();
    });
    it("a submission under 3 seconds after render gets 200 success and no email", async () => {
      expect(await post({ ...he, formSubmittedAt: he.formRenderedAt + 2999 })).toEqual({ status: 200, json: { success: true } });
      expect(sendMock).not.toHaveBeenCalled();
    });
    it("a missing or malformed timestamp counts as too fast: 200 success and no email", async () => {
      for (const body of [
        { ...he, formRenderedAt: undefined },
        { ...he, formSubmittedAt: undefined },
        { ...he, formRenderedAt: "1000", formSubmittedAt: "9000" },
        { ...he, formSubmittedAt: Number.NaN },
      ]) {
        expect(await post(body)).toEqual({ status: 200, json: { success: true } });
      }
      expect(sendMock).not.toHaveBeenCalled();
    });
    it("a spam submission learns nothing, even with invalid fields", async () => {
      expect(await post({ ...he, phone: "", hp_x: "x" })).toEqual({ status: 200, json: { success: true } });
      expect(sendMock).not.toHaveBeenCalled();
    });
    it("a normal submission at exactly 3 seconds sends one email, without the anti-spam fields", async () => {
      expect(await post({ ...he, formSubmittedAt: he.formRenderedAt + 3000 })).toEqual({ status: 200, json: { success: true } });
      expect(sendMock).toHaveBeenCalledTimes(1);
      const html = sendMock.mock.calls[0][0].html as string;
      expect(html).not.toContain("formRenderedAt");
      expect(html).not.toContain(String(he.formRenderedAt));
    });
  });
});

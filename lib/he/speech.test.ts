import { describe, expect, it } from "vitest";
import { isSignedReply, signReply } from "./speech";

describe("Hebrew chat speech signatures", () => {
  const key = "test-key";
  it("accepts a reply the chat route signed", () => {
    expect(isSignedReply("שלום", signReply("שלום", key), key)).toBe(true);
  });
  it("refuses other text with the same signature", () => {
    expect(isSignedReply("שלום לכם", signReply("שלום", key), key)).toBe(false);
  });
  it("refuses a signature made with another key", () => {
    expect(isSignedReply("שלום", signReply("שלום", "other"), key)).toBe(false);
  });
  it("refuses malformed signatures", () => {
    expect(isSignedReply("שלום", "", key)).toBe(false);
    expect(isSignedReply("שלום", "zz", key)).toBe(false);
  });
});

import { describe, it, expect } from "vitest";
import { errorMessage } from "./errors";

describe("errorMessage", () => {
  it("reads the message of an Error", () => {
    expect(errorMessage(new Error("no key"))).toBe("no key");
  });

  it("reads the message of a plain object", () => {
    expect(errorMessage({ message: "bridge failed" })).toBe("bridge failed");
  });

  it("falls back to the value itself", () => {
    expect(errorMessage("timeout")).toBe("timeout");
    expect(errorMessage(null)).toBe("null");
    expect(errorMessage(undefined)).toBe("undefined");
  });
});

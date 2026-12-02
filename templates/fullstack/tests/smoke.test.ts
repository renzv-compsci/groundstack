import { describe, expect, it } from "vitest";
import { greet, health } from "../packages/shared/src/index";

describe("shared contract", () => {
  it("greets a name", () => {
    expect(greet("Ada")).toBe("Hello, Ada.");
  });

  it("returns a healthy status", () => {
    expect(health()).toEqual({ status: "ok" });
  });
});

import { describe, expect, it } from "vitest";
import { tokenCost } from "./money";

describe("tokenCost", () => {
  it("prices tokens per million", () => {
    expect(tokenCost(2_000_000, 3)).toBe(6);
    expect(tokenCost(0, 15)).toBe(0);
  });
});

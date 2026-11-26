import { describe, it, expect } from "vitest";
import { checkRateLimit } from "../rate-limit";

describe("Rate limiter", () => {
  it("allows requests within limit and blocks once exceeded", () => {
    const key = "test-ip-1";
    expect(checkRateLimit(key, 2, 10_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 10_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 10_000).allowed).toBe(false);
  });
});

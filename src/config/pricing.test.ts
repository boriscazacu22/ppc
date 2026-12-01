import { describe, expect, it } from "vitest";
import { PLANS, FIRST_OFFER, formatPrice } from "./pricing";

describe("pricing", () => {
  it("plans cost 149, 249 and 399 MDL", () => {
    expect(PLANS.map((p) => formatPrice(p.price))).toEqual(["149 MDL", "249 MDL", "399 MDL"]);
  });
  it("classic is the highlighted plan", () => {
    expect(PLANS.find((p) => p.highlighted)?.id).toBe("classic");
  });
  it("first story offer is 189 MDL instead of 249 MDL", () => {
    expect(formatPrice(FIRST_OFFER.price)).toBe("189 MDL");
    expect(formatPrice(FIRST_OFFER.originalPrice)).toBe("249 MDL");
  });
});

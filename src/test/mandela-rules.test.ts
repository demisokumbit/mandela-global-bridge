import { describe, expect, it } from "vitest";

import { calcCargoTotal, checkPin, whatsappUrl } from "@/lib/mandela";

describe("Mandela Apps rules", () => {
  it("admin PIN is 1234", () => {
    expect(checkPin("1234")).toBe(true);
    expect(checkPin("0000")).toBe(false);
  });
  it("cargo price is weight times rate per kg", () => {
    expect(calcCargoTotal(10, { ratePerKg: 18, minKg: 0 })).toBe(180);
  });
  it("WhatsApp links go to +971558759646", () => {
    expect(whatsappUrl("hi")).toContain("wa.me/971558759646");
  });
});

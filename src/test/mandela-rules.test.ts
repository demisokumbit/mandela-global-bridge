import { describe, expect, it } from "vitest";

import {
  cargoQuote,
  checkPin,
  checkSecondFactor,
  generateCode,
  isDuplicateTxn,
  makeDefaultData,
  makeQuote,
  whatsappUrl,
  type Booking,
} from "@/lib/mandela";

const d = makeDefaultData();

describe("Mandela Apps rules", () => {
  it("admin PIN is 1234", () => {
    expect(checkPin("1234")).toBe(true);
    expect(checkPin("0000")).toBe(false);
  });

  it("2FA requires the second code when enabled", () => {
    expect(checkSecondFactor("", { twoFactor: false, secondCode: "" })).toBe(true);
    expect(checkSecondFactor("111", { twoFactor: true, secondCode: "999" })).toBe(false);
    expect(checkSecondFactor("999", { twoFactor: true, secondCode: "999" })).toBe(true);
  });

  it("quote total is base + official taxes + service fee", () => {
    expect(makeQuote(1000, 200, 75)).toEqual({ base: 1000, taxes: 200, fee: 75, total: 1275 });
  });

  it("cargo base is billable kg times the tier rate per kg", () => {
    const settings = { ...d.settings, cargoTaxPercent: 0, cargoServiceFee: 0 };
    const cargo = { ...d.cargo, standardRatePerKg: 16, expressRatePerKg: 28, minKg: 0 };
    expect(cargoQuote(10, "standard", cargo, settings).total).toBe(160);
    expect(cargoQuote(10, "express", cargo, settings).total).toBe(280);
  });

  it("payment codes use MGB-FLT / MGB-VIS / MGB-CRG prefixes", () => {
    expect(generateCode("flight", [])).toMatch(/^MGB-FLT-[A-Z0-9]{4}$/);
    expect(generateCode("visa", [])).toMatch(/^MGB-VIS-[A-Z0-9]{4}$/);
    expect(generateCode("cargo", [])).toMatch(/^MGB-CRG-[A-Z0-9]{4}$/);
  });

  it("blocks a bank transaction ID already used on another booking", () => {
    const used = { code: "MGB-FLT-AAAA", receipt: { txnId: "FT 2611-ABC", image: "", submittedAt: "" } } as Booking;
    expect(isDuplicateTxn("ft2611abc", [used])).toBe(true);
    expect(isDuplicateTxn("FT999", [used])).toBe(false);
  });

  it("WhatsApp links go to +971558759646 by default", () => {
    expect(whatsappUrl("hi")).toContain("wa.me/971558759646");
  });
});

import { convertAED as _conv } from "@/lib/mandela";
describe("GCC conversion", () => {
  it("converts AED 100 to SAR and KWD at the configured rates", () => {
    expect(_conv(100, { sarPerAed: 1.02, kwdPerAed: 0.084 })).toEqual({ sar: 102, kwd: 8.4 });
  });
});

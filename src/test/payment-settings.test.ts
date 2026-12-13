import { describe, expect, it } from "vitest";
import { paymentSettingsSchema } from "@/lib/payment-settings";
import { makeDefaultData, visaQuote, convertAED } from "@/lib/mandela";

const defaults = makeDefaultData();

describe("Owner payment settings", () => {
  it("accepts zero fees but rejects negative fees", () => {
    expect(paymentSettingsSchema.safeParse({ ...defaults.settings, visaServiceFee: 0 }).success).toBe(true);
    expect(paymentSettingsSchema.safeParse({ ...defaults.settings, visaServiceFee: -1 }).success).toBe(false);
  });
  it("requires positive finite GCC rates", () => {
    expect(paymentSettingsSchema.safeParse({ ...defaults.settings, sarPerAed: 0 }).success).toBe(false);
    expect(paymentSettingsSchema.safeParse({ ...defaults.settings, kwdPerAed: Infinity }).success).toBe(false);
    expect(convertAED(100, { sarPerAed: 1.03, kwdPerAed: 0.085 })).toEqual({ sar: 103, kwd: 8.5 });
  });
  it("limits tax percentage to 0 through 100", () => {
    expect(paymentSettingsSchema.safeParse({ ...defaults.settings, cargoTaxPercent: 100 }).success).toBe(true);
    expect(paymentSettingsSchema.safeParse({ ...defaults.settings, cargoTaxPercent: 101 }).success).toBe(false);
  });
  it("requires a usable WhatsApp phone number", () => {
    expect(paymentSettingsSchema.safeParse({ ...defaults.settings, whatsappNumber: "+971558759646" }).success).toBe(true);
    expect(paymentSettingsSchema.safeParse({ ...defaults.settings, whatsappNumber: "abc" }).success).toBe(false);
  });
  it("applies new fees to new quotes without changing an existing quote", () => {
    const price = { id: "test", type: "Test", officialFee: 300, taxes: 50, processing: "2 days" };
    const existing = visaQuote(price, false, { ...defaults.settings, visaServiceFee: 100 });
    expect(visaQuote(price, false, { ...defaults.settings, visaServiceFee: 125 }).total).toBe(475);
    expect(existing.total).toBe(450);
  });
});
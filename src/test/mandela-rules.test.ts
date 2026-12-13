import { describe, expect, it } from "vitest";
import { canApproveReceipt, reviewReceipt } from "@/lib/receipt-review";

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

const reviewBooking: Booking = {
  id: "review-1", code: "MGB-VIS-TEST", category: "visa", status: "receipt_submitted",
  createdAt: "2026-12-11T16:00:00Z", updatedAt: "2026-12-11T16:00:00Z",
  traveler: { name: "Test Customer", phone: "+971500000000" }, details: [],
  quote: { base: 1000, taxes: 200, fee: 75, total: 1275 }, stage: 0, source: "self",
  receipt: { image: "data:image/png;base64,test", txnId: "FT-123", submittedAt: "2026-12-11T16:00:00Z" },
};

describe("Owner receipt checks", () => {
  it("requires all four verification checks before approval", () => {
    expect(canApproveReceipt(reviewBooking, [reviewBooking], [true, true, true, false])).toBe(false);
    expect(canApproveReceipt(reviewBooking, [reviewBooking], [true, true, true, true])).toBe(true);
    expect(canApproveReceipt(reviewBooking, [reviewBooking], [])).toBe(false);
  });
  it("blocks approval when another booking uses the same normalized transaction ID", () => {
    const duplicate: Booking = { ...reviewBooking, id: "review-2", code: "MGB-VIS-OTHER" };
    expect(canApproveReceipt(reviewBooking, [reviewBooking, duplicate], [true, true, true, true])).toBe(false);
  });
  it("keeps the quoted AED total unchanged and clears an old rejection after approval", () => {
    const reviewed = reviewReceipt({ ...reviewBooking, rejectionReason: "Old reason" }, [reviewBooking], "approved", [true, true, true, true], "", "2026-12-11T17:00:00Z");
    expect(reviewed.status).toBe("approved");
    expect(reviewed.quote.total).toBe(1275);
    expect(reviewed.rejectionReason).toBeUndefined();
  });
  it("requires a rejection reason and saves it for the customer", () => {
    expect(reviewReceipt(reviewBooking, [reviewBooking], "rejected", [], " ", "now").status).toBe("receipt_submitted");
    expect(reviewReceipt(reviewBooking, [reviewBooking], "rejected", [], " Amount does not match ", "now").rejectionReason).toBe("Amount does not match");
  });
  it("does not approve bookings without a receipt or awaiting payment", () => {
    expect(canApproveReceipt({ ...reviewBooking, receipt: { image: "", txnId: "FT-123", submittedAt: "now" } }, [], [true, true, true, true])).toBe(false);
    expect(reviewReceipt({ ...reviewBooking, status: "pending_payment" }, [], "approved", [true, true, true, true], "", "now").status).toBe("pending_payment");
  });
});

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

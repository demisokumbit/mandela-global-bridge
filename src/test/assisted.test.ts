import { describe, expect, it } from "vitest";

import { completeAssistedRequest } from "@/lib/assisted";
import { makeQuote, type AssistedRequest, type Booking } from "@/lib/mandela";

const request: AssistedRequest = {
  id: "MGB-HELP-TEST",
  name: "Test Customer",
  phone: "+971500000000",
  service: "visa",
  idImage: "data:image/png;base64,test",
  notes: "Needs help",
  createdAt: "2026-12-16T00:00:00.000Z",
  status: "new",
};

const booking: Booking = {
  id: "booking-1",
  code: "MGB-VIS-TEST",
  category: "visa",
  status: "pending_payment",
  createdAt: "2026-12-16T00:00:00.000Z",
  updatedAt: "2026-12-16T00:00:00.000Z",
  traveler: { name: request.name, phone: request.phone },
  details: [],
  quote: makeQuote(300, 50, 100),
  stage: 0,
  source: "self",
};

describe("Assisted request completion", () => {
  it("creates one assisted booking with the owner's exact quote", () => {
    const result = completeAssistedRequest({ assisted: [request], bookings: [] }, request.id, booking);
    expect(result.bookings).toHaveLength(1);
    expect(result.bookings[0]?.source).toBe("assisted");
    expect(result.bookings[0]?.quote).toEqual({ base: 300, taxes: 50, fee: 100, total: 450 });
    expect(result.assisted[0]).toMatchObject({ status: "completed", bookingCode: booking.code });
  });

  it("does not create a duplicate booking when completed twice", () => {
    const first = completeAssistedRequest({ assisted: [request], bookings: [] }, request.id, booking);
    const duplicate = { ...booking, id: "booking-2", code: "MGB-VIS-DUP2" };
    const second = completeAssistedRequest(first, request.id, duplicate);
    expect(second.bookings).toHaveLength(1);
    expect(second.bookings[0]?.code).toBe(booking.code);
    expect(second.assisted[0]?.bookingCode).toBe(booking.code);
  });
});

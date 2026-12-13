import { isDuplicateTxn, normalizeTxnId, type Booking } from "./mandela";

export function canApproveReceipt(booking: Booking, bookings: Booking[], checks: boolean[]) {
  return booking.status === "receipt_submitted"
    && Boolean(booking.receipt?.image)
    && Boolean(normalizeTxnId(booking.receipt?.txnId ?? ""))
    && !isDuplicateTxn(booking.receipt?.txnId ?? "", bookings, booking.code)
    && checks.length === 4 && checks.every(Boolean);
}

export function reviewReceipt(
  booking: Booking,
  bookings: Booking[],
  decision: "approved" | "rejected",
  checks: boolean[],
  reason: string,
  now: string,
): Booking {
  if (booking.status !== "receipt_submitted") return booking;
  if (decision === "approved") {
    if (!canApproveReceipt(booking, bookings, checks)) return booking;
    const { rejectionReason: _oldReason, ...rest } = booking;
    return { ...rest, status: "approved", updatedAt: now };
  }
  if (!reason.trim()) return booking;
  return { ...booking, status: "rejected", rejectionReason: reason.trim(), updatedAt: now };
}
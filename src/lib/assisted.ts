import type { AppData, AssistedRequest, Booking } from "./mandela";

type AssistanceData = Pick<AppData, "assisted" | "bookings">;
type AssistanceResult = AssistanceData;

/**
 * Completes an assisted request once. Repeating the action cannot add a second booking.
 * The booking keeps the quote supplied by the owner and is marked as assisted.
 */
export function completeAssistedRequest(
  data: AssistanceData,
  requestId: string,
  booking: Booking,
): AssistanceResult {
  const request = data.assisted.find((item) => item.id === requestId);
  if (!request || request.status === "completed") {
    return { assisted: data.assisted, bookings: data.bookings };
  }

  const assistedBooking: Booking = { ...booking, source: "assisted" };
  const completed: AssistedRequest = { ...request, status: "completed", bookingCode: booking.code };
  return {
    bookings: [assistedBooking, ...data.bookings],
    assisted: data.assisted.map((item) => (item.id === requestId ? completed : item)),
  };
}

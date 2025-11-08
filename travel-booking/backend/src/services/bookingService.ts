import { Booking } from "../entities/Booking";
import { AppDataSource } from "../data-source";

export async function createBookingDraft(payload: {
  userId?: number;
  itinerary: any;
  totalAmount: number;
  currency?: string;
}) {
  const repo = AppDataSource.getRepository(Booking);
  const b = repo.create({
    total_amount: payload.totalAmount as any,
    currency: payload.currency || "INR",
    status: "pending",
    booking_payload: payload.itinerary,
  } as any);
  return repo.save(b);
}

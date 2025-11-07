import { Request, Response } from 'express';
import { createBookingDraft } from '../services/bookingService';
import { razor } from '../utils/razorpay';

export async function createBooking(req: Request, res: Response){
  const { userId, itinerary, amount, currency } = req.body;
  const booking = await createBookingDraft({ userId, itinerary, totalAmount: Number(amount), currency });
  const order = await razor.orders.create({ amount: Math.round(Number(amount) * 100), currency: currency || 'INR', receipt: `booking_${booking.id}` });
  return res.json({ bookingId: booking.id, razorpayOrderId: order.id, amount: order.amount, currency: order.currency });
}

// webhook endpoint for razorpay
export async function razorpayWebhook(req: Request, res: Response){
  // verify signature using razorpay SDK / crypto
  // keep it simple: respond 200
  console.log('webhook received', req.body);
  res.json({ ok: true });
}

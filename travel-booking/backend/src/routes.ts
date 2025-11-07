import express from 'express';
import { register, login } from './controllers/authController';
import { searchFlights } from './controllers/searchController';
import { createBooking, razorpayWebhook } from './controllers/bookingController';

const router = express.Router();
router.post('/auth/register', register);
router.post('/auth/login', login);
router.get('/search/flights', searchFlights);
router.post('/bookings/create', createBooking);
router.post('/webhooks/razorpay', express.json({ type: '*/*' }), razorpayWebhook);

export default router;

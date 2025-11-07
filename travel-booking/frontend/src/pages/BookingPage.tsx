import React from 'react';
import { useLocation, useParams } from 'react-router-dom';
import api from '../services/api';
import { Button } from 'antd';

export default function BookingPage(){
  const { id } = useParams();
  const { state } = useLocation() as any;
  const offer = state?.offer;

  const onCreateBooking = async () => {
    const res = await api.post('/bookings/create', { userId: 1, itinerary: offer, amount: offer.price.total, currency: offer.price.currency });
    const { razorpayOrderId } = res.data;
    // open Razorpay Checkout using global script
    const options = {
      key: import.meta.env.VITE_RZP_KEY,
      amount: Math.round(offer.price.total * 100),
      currency: offer.price.currency,
      order_id: razorpayOrderId,
      handler: function(response: any){ alert('Payment success: ' + JSON.stringify(response)); }
    } as any;
    const rz = new (window as any).Razorpay(options);
    rz.open();
  }

  return (
    <div style={{ padding: 20 }}>
      <h3>Booking: {offer?.airline} {offer?.flightNumber}</h3>
      <p>Price: {offer?.price?.total} {offer?.price?.currency}</p>
      <Button onClick={onCreateBooking}>Pay & Book</Button>
    </div>
  )
}

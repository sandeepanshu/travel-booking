import React from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { Button, Card } from 'antd';
import api from '../services/api';
import LayoutWrapper from '../components/LayoutWrapper';

export default function BookingPage() {
  const { state } = useLocation() as any;
  const offer = state?.offer;

  const handleBooking = async () => {
    const res = await api.post('/bookings/create', {
      userId: 1,
      itinerary: offer,
      amount: offer.price.total,
      currency: offer.price.currency,
    });
    const { razorpayOrderId } = res.data;

    const options = {
      key: import.meta.env.VITE_RZP_KEY,
      amount: Math.round(offer.price.total * 100),
      currency: offer.price.currency,
      order_id: razorpayOrderId,
      handler: function (response: any) {
        alert('Payment Success: ' + JSON.stringify(response));
      },
    };
    const rz = new (window as any).Razorpay(options);
    rz.open();
  };

  if (!offer) return <LayoutWrapper><p>No flight selected.</p></LayoutWrapper>;

  return (
    <LayoutWrapper>
      <Card title={`${offer.airline} ${offer.flightNumber}`} style={{ maxWidth: 500, margin: 'auto' }}>
        <p>{offer.origin} → {offer.destination}</p>
        <p>Departure: {offer.departure}</p>
        <p>Arrival: {offer.arrival}</p>
        <p>Price: ₹{offer.price.total}</p>
        <Button type="primary" onClick={handleBooking}>Pay & Book</Button>
      </Card>
    </LayoutWrapper>
  );
}

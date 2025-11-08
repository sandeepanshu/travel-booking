import React from "react";
import { Card, Button } from "antd";

interface FlightCardProps {
  flight: any;
  onBook: () => void;
}

export default function FlightCard({ flight, onBook }: FlightCardProps) {
  return (
    <Card
      title={`${flight.airline} ${flight.flightNumber}`}
      extra={
        <span>
          {flight.price.total} {flight.price.currency}
        </span>
      }
      style={{ marginBottom: 16 }}
    >
      <p>
        From: {flight.origin} | To: {flight.destination}
      </p>
      <p>Departure: {flight.departure}</p>
      <p>Arrival: {flight.arrival}</p>
      <Button type="primary" onClick={onBook}>
        Book Now
      </Button>
    </Card>
  );
}

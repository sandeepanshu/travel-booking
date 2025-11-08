import React from "react";
import { Form, Button, Card } from "antd";
import PassengerForm from "./PassengerForm";

interface Props {
  passengersCount: number;
  onFinish: (values: any) => void;
}

export default function BookingForm({ passengersCount, onFinish }: Props) {
  return (
    <Form layout="vertical" onFinish={onFinish}>
      {Array.from({ length: passengersCount }).map((_, i) => (
        <Card title={`Passenger ${i + 1}`} key={i} style={{ marginBottom: 16 }}>
          <PassengerForm prefix={`passengers[${i}]`} />
        </Card>
      ))}
      <Form.Item>
        <Button type="primary" htmlType="submit">
          Continue to Payment
        </Button>
      </Form.Item>
    </Form>
  );
}

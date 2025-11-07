import React from 'react';
import { Card, Button } from 'antd';

interface Props {
  total: number;
  currency: string;
  onPay: () => void;
}

export default function PaymentCard({ total, currency, onPay }: Props) {
  return (
    <Card title="Payment Summary">
      <p>Total Amount: {total} {currency}</p>
      <Button type="primary" block onClick={onPay}>Pay & Book</Button>
    </Card>
  );
}

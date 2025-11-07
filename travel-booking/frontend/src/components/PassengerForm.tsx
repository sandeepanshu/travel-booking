import React from 'react';
import { Form, Input, DatePicker, Select } from 'antd';

const { Option } = Select;

interface Props {
  prefix: string;
}

export default function PassengerForm({ prefix }: Props) {
  return (
    <>
      <Form.Item label="First Name" name={[prefix, 'firstName']} rules={[{ required: true }]}>
        <Input />
      </Form.Item>
      <Form.Item label="Last Name" name={[prefix, 'lastName']} rules={[{ required: true }]}>
        <Input />
      </Form.Item>
      <Form.Item label="DOB" name={[prefix, 'dob']} rules={[{ required: true }]}>
        <DatePicker style={{ width: '100%' }} />
      </Form.Item>
      <Form.Item label="Passenger Type" name={[prefix, 'type']} rules={[{ required: true }]}>
        <Select>
          <Option value="adult">Adult</Option>
          <Option value="child">Child</Option>
          <Option value="infant">Infant</Option>
        </Select>
      </Form.Item>
      <Form.Item label="Passport Number" name={[prefix, 'passport']} rules={[{ required: true }]}>
        <Input />
      </Form.Item>
    </>
  );
}

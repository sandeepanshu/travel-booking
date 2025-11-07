import React from 'react';
import { Table, Tag, Space } from 'antd';
import LayoutWrapper from '../components/LayoutWrapper';

export default function AdminDashboard() {
  const columns = [
    { title: 'Booking ID', dataIndex: 'id', key: 'id' },
    { title: 'User', dataIndex: ['user','name'], key: 'user' },
    { title: 'Amount', dataIndex: 'total_amount', key: 'amount' },
    { title: 'Status', dataIndex: 'status', key: 'status', render: (status: string) => {
      let color = status === 'confirmed' ? 'green' : status === 'pending' ? 'orange' : 'red';
      return <Tag color={color}>{status.toUpperCase()}</Tag>;
    }},
    { title: 'Action', key: 'action', render: (_: any, record: any) => (
      <Space>
        <a href="#">View</a>
        <a href="#">Cancel</a>
      </Space>
    )},
  ];

  const data = [
    { id: 1, user: { name: 'Sandeep' }, total_amount: 5000, status: 'confirmed' },
    { id: 2, user: { name: 'Harshita' }, total_amount: 7500, status: 'pending' },
  ];

  return (
    <LayoutWrapper>
      <h2>Admin Dashboard — Bookings</h2>
      <Table columns={columns} dataSource={data} rowKey="id" />
    </LayoutWrapper>
  );
}

import React, { useEffect, useState } from "react";
import {
  Layout,
  Menu,
  Card,
  Table,
  Button,
  Modal,
  Form,
  Input,
  InputNumber,
  DatePicker,
  message,
  Tabs,
  Tag,
  Space,
} from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { adminService, Flight, Booking } from "../services/adminService";
import LayoutWrapper from "../components/LayoutWrapper";

const { TabPane } = Tabs;

export default function AdminDashboard() {
  const [flights, setFlights] = useState<Flight[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingFlight, setEditingFlight] = useState<Flight | null>(null);
  const [form] = Form.useForm();

  // Load initial data
  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);
    try {
      const [flightsData, bookingsData] = await Promise.all([
        adminService.getFlights(),
        adminService.getBookings(),
      ]);
      setFlights(flightsData);
      setBookings(bookingsData);
    } catch (error) {
      message.error("Failed to load data");
    } finally {
      setLoading(false);
    }
  }

  // Flight Management
  const handleAddEditFlight = async (values: any) => {
    try {
      if (editingFlight) {
        await adminService.updateFlight(editingFlight.id, values);
        message.success("Flight updated successfully");
      } else {
        await adminService.createFlight(values);
        message.success("Flight created successfully");
      }
      setModalVisible(false);
      form.resetFields();
      loadData();
    } catch (error) {
      message.error("Operation failed");
    }
  };

  const handleDeleteFlight = async (id: string) => {
    try {
      await adminService.deleteFlight(id);
      message.success("Flight deleted successfully");
      loadData();
    } catch (error) {
      message.error("Delete failed");
    }
  };

  // Booking Management
  const handleUpdateBookingStatus = async (
    bookingId: string,
    status: Booking["status"]
  ) => {
    try {
      await adminService.updateBookingStatus(bookingId, status);
      message.success("Booking status updated");
      loadData();
    } catch (error) {
      message.error("Status update failed");
    }
  };

  // Table Columns
  const flightColumns = [
    { title: "Airline", dataIndex: "airline", key: "airline" },
    { title: "Flight No", dataIndex: "flightNumber", key: "flightNumber" },
    { title: "From", dataIndex: "origin", key: "origin" },
    { title: "To", dataIndex: "destination", key: "destination" },
    { title: "Departure", dataIndex: "departure", key: "departure" },
    { title: "Arrival", dataIndex: "arrival", key: "arrival" },
    {
      title: "Price",
      dataIndex: ["price", "total"],
      key: "price",
      render: (price: number) => `₹${price}`,
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: Flight) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => {
              setEditingFlight(record);
              form.setFieldsValue(record);
              setModalVisible(true);
            }}
          />
          <Button
            type="link"
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDeleteFlight(record.id)}
          />
        </Space>
      ),
    },
  ];

  const bookingColumns = [
    { title: "Booking ID", dataIndex: "id", key: "id" },
    { title: "User ID", dataIndex: "userId", key: "userId" },
    { title: "Flight ID", dataIndex: "flightId", key: "flightId" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: string) => (
        <Tag
          color={
            status === "confirmed"
              ? "green"
              : status === "pending"
              ? "gold"
              : "red"
          }
        >
          {status.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: "Amount",
      dataIndex: "totalAmount",
      key: "amount",
      render: (amount: number) => `₹${amount}`,
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: Booking) => (
        <Space>
          <Button
            type="link"
            onClick={() => handleUpdateBookingStatus(record.id, "confirmed")}
            disabled={record.status === "confirmed"}
          >
            Confirm
          </Button>
          <Button
            type="link"
            danger
            onClick={() => handleUpdateBookingStatus(record.id, "cancelled")}
            disabled={record.status === "cancelled"}
          >
            Cancel
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <LayoutWrapper>
      <Card
        title="Admin Dashboard"
        style={{ margin: "24px auto", maxWidth: 1200 }}
      >
        <Tabs defaultActiveKey="flights">
          <TabPane tab="Flights" key="flights">
            <div style={{ marginBottom: 16 }}>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => {
                  setEditingFlight(null);
                  form.resetFields();
                  setModalVisible(true);
                }}
              >
                Add Flight
              </Button>
            </div>
            <Table
              columns={flightColumns}
              dataSource={flights}
              rowKey="id"
              loading={loading}
            />
          </TabPane>

          <TabPane tab="Bookings" key="bookings">
            <Table
              columns={bookingColumns}
              dataSource={bookings}
              rowKey="id"
              loading={loading}
            />
          </TabPane>
        </Tabs>

        {/* Flight Add/Edit Modal */}
        <Modal
          title={editingFlight ? "Edit Flight" : "Add Flight"}
          open={modalVisible}
          onOk={form.submit}
          onCancel={() => {
            setModalVisible(false);
            form.resetFields();
          }}
        >
          <Form form={form} layout="vertical" onFinish={handleAddEditFlight}>
            <Form.Item
              name="airline"
              label="Airline"
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              name="flightNumber"
              label="Flight Number"
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              name="origin"
              label="Origin"
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              name="destination"
              label="Destination"
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              name="departure"
              label="Departure Time"
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              name="arrival"
              label="Arrival Time"
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              name={["price", "total"]}
              label="Price"
              rules={[{ required: true }]}
            >
              <InputNumber min={0} prefix="₹" style={{ width: "100%" }} />
            </Form.Item>
          </Form>
        </Modal>
      </Card>
    </LayoutWrapper>
  );
}

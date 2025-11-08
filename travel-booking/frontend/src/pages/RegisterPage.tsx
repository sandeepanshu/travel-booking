import React, { useState } from "react";
import { Form, Input, Button, Card, message, Spin } from "antd";
import { useNavigate, Link } from "react-router-dom";
import LayoutWrapper from "../components/LayoutWrapper";
import api from "../services/api";

interface RegisterValues {
  name: string;
  email: string;
  password: string;
  confirm?: string; // excluded from API request
}

export default function RegisterPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  async function onFinish(values: RegisterValues) {
    try {
      setLoading(true);
      // Remove confirm password before sending to API
      const { confirm, ...registrationData } = values;

      await api.post("/auth/register", registrationData);

      message.success(
        "Registration successful! Please login with your credentials."
      );
      navigate("/login");
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Registration failed. Please try again.";
      message.error(errorMessage);
      console.error("Registration error:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <LayoutWrapper>
      <Card title="Register" style={{ maxWidth: 520, margin: "24px auto" }}>
        <Form name="register" layout="vertical" onFinish={onFinish}>
          <Form.Item
            label="Full Name"
            name="name"
            rules={[{ required: true, message: "Please input your name" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Please input your email" },
              { type: "email", message: "Please enter a valid email" },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please input your password" }]}
            hasFeedback
          >
            <Input.Password />
          </Form.Item>

          <Form.Item
            label="Confirm Password"
            name="confirm"
            dependencies={["password"]}
            hasFeedback
            rules={[
              { required: true, message: "Please confirm your password" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("password") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error("Passwords do not match"));
                },
              }),
            ]}
          >
            <Input.Password />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading}>
              Register
            </Button>
          </Form.Item>

          <div style={{ textAlign: "center" }}>
            Already have an account? <Link to="/login">Login</Link>
          </div>
        </Form>
      </Card>
    </LayoutWrapper>
  );
}

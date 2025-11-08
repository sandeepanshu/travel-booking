import React, { useState } from "react";
import { Form, Input, Button, Card, message } from "antd";
import { useNavigate, Link } from "react-router-dom";
import LayoutWrapper from "../components/LayoutWrapper";
import api from "../services/api";

interface LoginValues {
  email: string;
  password: string;
}

export default function LoginPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  async function onFinish(values: LoginValues) {
    setLoading(true);
    try {
      const res = await api.post("/auth/login", values);
      const data = res.data;

      // Store token and user data
      if (data?.token) {
        localStorage.setItem("authToken", data.token);
        // Extract user info from response or token
        const userData = {
          email: values.email, // we know this from the form
          ...data.user, // spread any user data from response
        };
        localStorage.setItem("userData", JSON.stringify(userData));

        // Log stored data for debugging
        console.log("Stored user data:", userData);
      }

      message.success("Logged in successfully");
      navigate("/");
    } catch (error: any) {
      const msg =
        error?.response?.data?.message || error?.message || "Unable to login";
      message.error(msg);
      console.error("Login error:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <LayoutWrapper>
      <Card title="Login" style={{ maxWidth: 420, margin: "40px auto" }}>
        <Form name="login" layout="vertical" onFinish={onFinish}>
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
          >
            <Input.Password />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              Login
            </Button>
          </Form.Item>

          <div style={{ textAlign: "center" }}>
            No account? <Link to="/register">Register</Link>
          </div>
        </Form>
      </Card>
    </LayoutWrapper>
  );
}

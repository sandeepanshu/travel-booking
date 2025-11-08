import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { Spin, message } from "antd";
import api from "../services/api";

interface Props {
  children: React.ReactNode;
}

export default function AdminRoute({ children }: Props) {
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    async function checkAdmin() {
      try {
        const res = await api.get("/auth/me");
        const isUserAdmin = res.data?.role === "admin";
        setIsAdmin(isUserAdmin);
        if (!isUserAdmin) {
          message.error("Access denied. Admin privileges required.");
        }
      } catch (error) {
        setIsAdmin(false);
        message.error("Please login as admin");
      } finally {
        setLoading(false);
      }
    }

    checkAdmin();
  }, []);

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <Spin size="large" />
      </div>
    );
  }

  if (!isAdmin) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

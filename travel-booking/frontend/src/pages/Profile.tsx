import React, { useEffect, useState } from "react";
import { Card, Spin, Button, message } from "antd";
import { useNavigate } from "react-router-dom";
import LayoutWrapper from "../components/LayoutWrapper";
import api from "../services/api";
import { getStoredUserData, clearAuth } from "../services/auth";

function tryDecodeToken(token: string | null) {
  if (!token) return null;
  try {
    const payload = token.split(".")[1];
    if (!payload) return null;
    // base64 decode, handle url-safe base64
    const json = atob(payload.replace(/-/g, "+").replace(/_/g, "/"));
    return JSON.parse(json);
  } catch (e) {
    return null;
  }
}

export default function Profile() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;

    async function load() {
      setLoading(true);
      try {
        // First try to get stored user data
        const storedData = getStoredUserData();
        if (storedData && mounted) {
          setUser(storedData);
          setLoading(false);
        }

        // Then fetch fresh data from API
        const res = await api.get("/auth/me");
        if (mounted && res.data) {
          setUser(res.data);
          // Store the fresh data
          localStorage.setItem("userData", JSON.stringify(res.data));
        }
      } catch (err) {
        // If API call fails, try to decode token as last resort
        const token = localStorage.getItem("authToken");
        const decoded = tryDecodeToken(token);
        console.log(decoded, "Decoded");
        if (decoded && mounted) {
          const userData = {
            id: decoded.sub || decoded.id,
            name: decoded.name || decoded.username || "",
            email: decoded.email || "",
            createdAt: decoded.iat
              ? new Date(decoded.iat * 1000).toISOString()
              : null,
          };
          setUser(userData);
          // Store this basic data
          localStorage.setItem("userData", JSON.stringify(userData));
        } else {
          message.error("Could not load profile data");
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    load();
    return () => {
      mounted = false;
    };
  }, []);

  function handleLogout() {
    clearAuth(); // use the auth utility to clear all auth data
    message.success("Logged out");
    navigate("/");
  }

  return (
    <LayoutWrapper>
      <Card title="Profile" style={{ maxWidth: 600, margin: "24px auto" }}>
        {loading ? (
          <div
            style={{ display: "flex", justifyContent: "center", padding: 40 }}
          >
            <Spin size="large" />
          </div>
        ) : user ? (
          <div>
            <div
              style={{
                padding: "20px",
                backgroundColor: "#f5f5f5",
                borderRadius: "8px",
                marginBottom: "20px",
              }}
            >
              <h3 style={{ marginBottom: "16px", color: "#1890ff" }}>
                Personal Information
              </h3>
              <p style={{ marginBottom: "12px" }}>
                <strong>Name: </strong>
                <span style={{ marginLeft: "8px" }}>
                  {user.name ||
                    user.username ||
                    user.email?.split("@")[0] ||
                    "-"}
                </span>
              </p>
              <p style={{ marginBottom: "12px" }}>
                <strong>Email: </strong>
                <span style={{ marginLeft: "8px" }}>{user.email || "-"}</span>
              </p>
              <p
                style={{
                  marginBottom: "12px",
                  fontSize: "12px",
                  color: "#666",
                }}
              >
                {user.name ? "" : "Note: Using email username as display name"}
              </p>
              <p style={{ marginBottom: "12px" }}>
                <strong>User ID: </strong>
                <span style={{ marginLeft: "8px" }}>
                  {user.id || user.sub || "-"}
                </span>
              </p>
              <p style={{ marginBottom: "12px" }}>
                <strong>Joined: </strong>
                <span style={{ marginLeft: "8px" }}>
                  {user.createdAt
                    ? new Date(user.createdAt).toLocaleDateString()
                    : "-"}
                </span>
              </p>
            </div>

            <div style={{ marginTop: 24 }}>
              <Button
                type="primary"
                style={{ marginRight: 16 }}
                onClick={() => navigate("/flights")}
              >
                Book a Flight
              </Button>
              <Button danger onClick={handleLogout}>
                Logout
              </Button>
            </div>
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: "20px" }}>
            <p style={{ marginBottom: "16px" }}>
              Please login to view your profile information.
            </p>
            <Button type="primary" onClick={() => navigate("/login")}>
              Login
            </Button>
          </div>
        )}
      </Card>
    </LayoutWrapper>
  );
}

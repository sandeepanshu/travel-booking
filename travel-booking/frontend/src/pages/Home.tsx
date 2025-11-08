import React from "react";
import { Card, Row, Col, Button } from "antd";
import { useNavigate } from "react-router-dom";
import LayoutWrapper from "../components/LayoutWrapper";

export default function Home() {
  const navigate = useNavigate();

  return (
    <LayoutWrapper>
      {/* Hero section */}
      <div
        style={{
          background:
            "url(https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1470&q=80) center/cover no-repeat",
          color: "#fff",
          padding: "80px 20px",
          textAlign: "center",
          borderRadius: 10,
          marginBottom: 40,
        }}
      >
        <h1 style={{ fontSize: 48, fontWeight: "bold" }}>Explore the World</h1>
        <p style={{ fontSize: 18, marginBottom: 20 }}>
          Book flights, hotels, trains & cars in one place
        </p>
        <Button
          type="primary"
        size="large"
          onClick={() => navigate("/flights")}
        >
          Search Flights
        </Button>
      </div>

      {/* Categories */}
      <Row gutter={[16, 16]}>
        {[
          { title: "Flights", img: "✈️", action: "/flights" },
          { title: "Hotels", img: "🏨", action: "#" },
          { title: "Trains", img: "🚆", action: "#" },
          { title: "Cars", img: "🚗", action: "#" },
        ].map((cat) => (
          <Col xs={24} sm={12} md={6} key={cat.title}>
            <Card
              hoverable
              style={{ textAlign: "center", fontSize: 18, fontWeight: "bold" }}
            >
              <div style={{ fontSize: 40 }}>{cat.img}</div>
              <p>{cat.title}</p>
              <Button type="primary" onClick={() => navigate(cat.action)}>
                Explore
              </Button>
            </Card>
          </Col>
        ))}
      </Row>
    </LayoutWrapper>
  );
}

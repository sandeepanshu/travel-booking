import React, { useState } from "react";
import { Input, Button, DatePicker, Card, Row, Col, Spin, message } from "antd";
import { useQuery } from "@tanstack/react-query";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import LayoutWrapper from "../components/LayoutWrapper";
import { mockFlights } from "../services/mockFlightData";

export default function FlightSearch() {
  const [from, setFrom] = useState("DEL");
  const [to, setTo] = useState("BOM");
  const [date, setDate] = useState("");
  const navigate = useNavigate();

  const fetchFlights = async () => {
    try {
      const res = await api.get("/flights", {
        params: { from, to, date },
      });
      return res.data.offers;
    } catch (error) {
      console.log("Using mock data for development");
      return mockFlights;
    }
  };

  const { data, refetch, isFetching } = useQuery(
    ["flights", from, to, date],
    fetchFlights,
    { enabled: false }
  );

  return (
    <LayoutWrapper>
      <h2 style={{ marginBottom: 20 }}>Search Flights</h2>

      {/* Search form */}
      <Row gutter={8} style={{ marginBottom: 16 }} wrap>
        <Col xs={24} sm={6}>
          <Input
            placeholder="From"
            value={from}
            onChange={(e) => setFrom(e.target.value.toUpperCase())}
          />
        </Col>
        <Col xs={24} sm={6}>
          <Input
            placeholder="To"
            value={to}
            onChange={(e) => setTo(e.target.value.toUpperCase())}
          />
        </Col>
        <Col xs={24} sm={6}>
          <DatePicker
            onChange={(_: any, dateString: string | string[]) =>
              setDate(
                Array.isArray(dateString) ? dateString[0] : dateString ?? ""
              )
            }
            style={{ width: "100%" }}
          />
        </Col>
        <Col xs={24} sm={6}>
          <Button
            type="primary"
            onClick={() => refetch()}
            style={{ width: "100%" }}
          >
            Search
          </Button>
        </Col>
      </Row>

      {/* Results */}
      {isFetching ? (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "200px",
          }}
        >
          <Spin size="large" />
        </div>
      ) : (
        <Row gutter={[16, 16]}>
          {data?.map((flight: any) => (
            <Col xs={24} sm={12} md={8} lg={6} key={flight.id}>
              <Card hoverable style={{ borderRadius: 10 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    marginBottom: 10,
                  }}
                >
                  <img
                    src={`https://logo.clearbit.com/${flight.airline.toLowerCase()}.com`}
                    alt="logo"
                    style={{ width: 40, marginRight: 10 }}
                    onError={(e: any) => (e.target.style.display = "none")}
                  />
                  <strong>
                    {flight.airline} {flight.flightNumber}
                  </strong>
                </div>
                <p>
                  {flight.origin} → {flight.destination}
                </p>
                <p>Departure: {flight.departure}</p>
                <p>Arrival: {flight.arrival}</p>
                <p style={{ fontSize: 16, fontWeight: "bold" }}>
                  ₹{flight.price.total}
                </p>
                <Button
                  type="primary"
                  block
                  onClick={() =>
                    navigate(`/booking/${flight.id}`, {
                      state: { offer: flight },
                    })
                  }
                >
                  Book Now
                </Button>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </LayoutWrapper>
  );
}

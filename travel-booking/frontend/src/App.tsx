import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import FlightSearch from "./pages/FlightSearch";
import BookingPage from "./pages/BookingPage";
import AdminDashboard from "./admin/AdminDashboard";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Profile from "./pages/Profile";

export default function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/flights" element={<FlightSearch />} />
        <Route path="/booking/:id" element={<BookingPage />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/profile" element={<Profile />} />
        {/* Add a catch-all route for 404 */}
        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  );
}

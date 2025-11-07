import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import FlightSearch from './pages/FlightSearch';
import BookingPage from './pages/BookingPage';
import AdminDashboard from './admin/AdminDashboard';

export default function App(){
  return (
    <div>
      <nav style={{ padding: 12, display: 'flex', gap: 8 }}>
        <Link to="/">Home</Link>
        <Link to="/flights">Flights</Link>
        <Link to="/admin">Admin</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/flights" element={<FlightSearch/>} />
        <Route path="/booking/:id" element={<BookingPage/>} />
        <Route path="/admin" element={<AdminDashboard/>} />
      </Routes>
    </div>
  )
}

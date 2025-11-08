import api from "./api";

export interface Flight {
  id: string;
  airline: string;
  flightNumber: string;
  origin: string;
  destination: string;
  departure: string;
  arrival: string;
  price: {
    total: number;
    currency: string;
  };
}

export interface Booking {
  id: string;
  userId: string;
  flightId: string;
  status: "pending" | "confirmed" | "cancelled";
  passengers: Array<{
    name: string;
    age: number;
  }>;
  totalAmount: number;
  createdAt: string;
}

export const adminService = {
  // Flights
  getFlights: () => api.get("/admin/flights").then((res) => res.data),
  createFlight: (flight: Partial<Flight>) => api.post("/admin/flights", flight),
  updateFlight: (id: string, flight: Partial<Flight>) =>
    api.put(`/admin/flights/${id}`, flight),
  deleteFlight: (id: string) => api.delete(`/admin/flights/${id}`),

  // Bookings
  getBookings: () => api.get("/admin/bookings").then((res) => res.data),
  updateBookingStatus: (id: string, status: Booking["status"]) =>
    api.put(`/admin/bookings/${id}/status`, { status }),

  // Users
  getUsers: () => api.get("/admin/users").then((res) => res.data),
  getUserBookings: (userId: string) =>
    api.get(`/admin/users/${userId}/bookings`).then((res) => res.data),
};

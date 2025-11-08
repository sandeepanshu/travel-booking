import axios from "axios";

const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE || "/api" });

// Attach auth token automatically to requests when present
api.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (e) {
    // ignore errors reading localStorage
  }
  return config;
});

export default api;

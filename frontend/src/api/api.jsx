import axios from "axios";

// Create Axios instance with base URL from .env
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Attach token to every request if it exists
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  // Optionally, attach userId to every request body for convenience
  const userId = localStorage.getItem("userId");
  if (userId && req.method !== "get") {
    req.data = { ...req.data, userId }; // merge userId into request body
  }

  return req;
});

export default API;

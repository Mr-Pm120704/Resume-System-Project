import axios from "axios";

// Base URL for backend API
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const httpClient = axios.create({
  baseURL: API_URL, // ✅ baseURL already includes /api
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach JWT token from localStorage to every request
httpClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default httpClient;

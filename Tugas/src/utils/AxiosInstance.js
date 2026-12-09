import axios from "axios";

const AxiosInstance = axios.create({
  // Deploy: API same-origin di /api (Worker psk-0xvdkaaa + D1).
  // Lokal: tetap json-server di 3001 (`npm run serve`).
  baseURL: import.meta.env.DEV ? "http://127.0.0.1:3001" : "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Deploy: kirim token login (dari POST /api/auth/login) di semua request API
// supaya tulis (POST/PUT/DELETE) lolos guard server. Lokal (json-server)
// mengabaikan header ini. Token disimpan di localStorage saat login,
// dihapus saat logout (Sidebar.jsx).
AxiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("psk_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default AxiosInstance;
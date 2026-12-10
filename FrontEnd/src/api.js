export const API = import.meta.env.VITE_API_URL || "http://localhost:8080";

export const authHeaders = () => {
  const t = localStorage.getItem("token");
  return t ? { Authorization: `Bearer ${t}` } : {};
};

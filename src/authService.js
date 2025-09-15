// frontend/src/authService.js
import API from "./api.js";

export const login = async (email, password) => {
  const res = await API.post("/auth/login", { email, password });
  if (res.data.token) {
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("role", res.data.role);
    localStorage.setItem("tenant", res.data.tenant);
  }
  return res.data;
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("tenant");
};

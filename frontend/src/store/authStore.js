import { create } from "zustand";
import api from "../api";

const useAuthStore = create((set, get) => ({
  user: null,
  token: localStorage.getItem("token") || null,
  loading: false,
  error: null,

  setUserFromToken: async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      set({ loading: true, error: null });
      const res = await api.get("/auth/me");
      set({ user: res.data, loading: false });
    } catch (err) {
      console.error(err);
      set({ user: null, token: null, loading: false });
      localStorage.removeItem("token");
    }
  },

  login: async (email, password) => {
    try {
      set({ loading: true, error: null });
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      set({ user: res.data, token: res.data.token, loading: false });
      return true;
    } catch (err) {
      set({
        error: err.response?.data?.message || "Login failed",
        loading: false
      });
      return false;
    }
  },

  register: async (data) => {
    try {
      set({ loading: true, error: null });
      const res = await api.post("/auth/register", data);
      localStorage.setItem("token", res.data.token);
      set({ user: res.data, token: res.data.token, loading: false });
      return true;
    } catch (err) {
      set({
        error: err.response?.data?.message || "Registration failed",
        loading: false
      });
      return false;
    }
  },

  logout: () => {
    localStorage.removeItem("token");
    set({ user: null, token: null });
  }
}));

export default useAuthStore;
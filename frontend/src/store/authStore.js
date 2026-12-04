
import { create } from "zustand";
import { authAPI } from "../services/api";

const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  isInitialized: false,
  error: null,

  // Register
  register: async (userData) => {
    set({ isLoading: true, error: null });

    try {
      const response = await authAPI.register(userData);

      set({
        user: response.user,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });

      return { success: true, data: response };
    } catch (error) {
      const message =
        error.response?.data?.message || "Registration failed.";

      set({ isLoading: false, error: message });

      return { success: false, message };
    }
  },

  // Login
  login: async (credentials) => {
    set({ isLoading: true, error: null });

    try {
      const response = await authAPI.login(credentials);

      set({
        user: response.user,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });

      return { success: true, data: response };
    } catch (error) {
      const message =
        error.response?.data?.message || "Login failed.";

      set({ isLoading: false, error: message });

      return { success: false, message };
    }
  },

  // Logout
  logout: async () => {
    set({ isLoading: true, error: null });

    try {
      await authAPI.logout();
    } catch (error) {
      console.error("Logout request failed:", error);
    } finally {
      set({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      });
    }
  },

  // Restore session after page refresh
  fetchCurrentUser: async () => {
    set({ isLoading: true, error: null });

    try {
      const response = await authAPI.getCurrentUser();

      set({
        user: response.user,
        isAuthenticated: true,
        isLoading: false,
        isInitialized: true,
        error: null,
      });

      return true;
    } catch {
      set({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        isInitialized: true,
        error: null,
      });

      return false;
    }
  },

  // Clear errors
  clearError: () => set({ error: null }),
}));

export default useAuthStore;


import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import api from "../services/api";

// Create Authentication Context
const AuthContext = createContext(null);

// Authentication Provider
export function AuthProvider({ children }) {

  // Previously logged-in user from sessionStorage
  const [user, setUser] = useState(() => {
    try {
      const savedUser = sessionStorage.getItem("user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      sessionStorage.removeItem("user");
      return null;
    }
  });

  // Login function
  const login = async (username, password) => {

    const response = await api.post("users/login/", {
      username,
      password,
    });

    const { access, refresh, user } = response.data;

    // Validate API response
    if (!access || !refresh || !user) {
      throw new Error("Invalid login response from server.");
    }

    // Save authentication data
    sessionStorage.setItem("access", access);
    sessionStorage.setItem("refresh", refresh);
    sessionStorage.setItem("user", JSON.stringify(user));

    // Update React state
    setUser(user);

    return user;
  };

  // Logout function
  const logout = async () => {

    const refreshToken = sessionStorage.getItem("refresh");

    try {
      // Send refresh token to Django backend
      if (refreshToken) {
        await api.post("users/logout/", {
          refresh: refreshToken,
        });
      }

    } catch (error) {
      console.error(
        "Backend Logout Error:",
        error.response?.data || error.message
      );

    } finally {
      // Clear local authentication data
      sessionStorage.removeItem("access");
      sessionStorage.removeItem("refresh");
      sessionStorage.removeItem("user");

      // Update React state
      setUser(null);
    }
  };

  // Clear user state if token refresh fails
  useEffect(() => {
    const handleAuthLogout = () => {
      sessionStorage.removeItem("access");
      sessionStorage.removeItem("refresh");
      sessionStorage.removeItem("user");

      setUser(null);
    };

    window.addEventListener("auth:logout", handleAuthLogout);

    return () => {
      window.removeEventListener("auth:logout", handleAuthLogout);
    };
  }, []);

  // Authentication status
  const isAuthenticated = Boolean(
    user && sessionStorage.getItem("access")
  );

  // Share authentication data
  const value = {
    user,
    isAuthenticated,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}

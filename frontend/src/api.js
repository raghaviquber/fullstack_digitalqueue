import axios from "axios";

const API_BASE_URL = "http://localhost:5000";

// ✅ Axios instance
export const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Attach JWT automatically
api.interceptors.request.use(
  (config) => {
    const rawToken = localStorage.getItem("token");

    if (rawToken) {
      // 🔥 Clean token (handles accidental "Bearer Bearer")
      const cleanToken = rawToken.replace(/^Bearer\s+/i, "").trim();

      config.headers.Authorization = `Bearer ${cleanToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ Optional helper
export const getAuthHeader = () => {
  const rawToken = localStorage.getItem("token");

  if (!rawToken) return {};

  const cleanToken = rawToken.replace(/^Bearer\s+/i, "").trim();

  return {
    Authorization: `Bearer ${cleanToken}`,
  };
};

// ✅ Global response handler (VERY IMPORTANT)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.log("API ERROR:", error.response?.data || error.message);

    // 🔥 If token expired / invalid → logout
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("role");

      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);
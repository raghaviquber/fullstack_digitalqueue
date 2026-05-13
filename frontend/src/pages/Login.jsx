import { useState } from "react";
import axios from "axios";

const Login = () => {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAuth = async () => {
    if (loading) return;
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const endpoint =
        mode === "login"
          ? "http://localhost:5000/api/auth/login"
          : "http://localhost:5000/api/auth/register";

      const res = await axios.post(endpoint, {
        email,
        password,
      });

      console.log("AUTH RESPONSE:", res.data);

      // ✅ Ensure token exists
      if (!res.data || !res.data.token) {
        throw new Error("Token not received");
      }

      const cleanToken = res.data.token.toString().trim();

      localStorage.setItem("token", cleanToken);
      localStorage.setItem("role", res.data.user?.role || "user");

      console.log("Saved Token:", localStorage.getItem("token"));

      alert(
        mode === "login"
          ? "Login successful ✅"
          : "Registration successful ✅"
      );

      // 🔥 CRITICAL FIX: force reload so App detects token
      window.location.href = "/dashboard";

    } catch (err) {
      console.log("ERROR:", err.response?.data);

      alert(
        err.response?.data?.msg ||
        err.response?.data?.message ||
        (mode === "login" ? "Login failed" : "Registration failed")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center text-white overflow-hidden">

      {/* Background */}
      <img
        src="/video-frame.jpg"
        alt=""
        className="absolute w-full h-full object-cover"
        style={{ zIndex: -2, opacity: 0.9 }}
      />

      <div
        className="absolute inset-0"
        style={{ zIndex: -1, background: "rgba(0,0,0,0.25)" }}
      />

      {/* Login Card */}
      <div className="bg-white/10 backdrop-blur-md p-8 rounded-xl w-full max-w-md shadow-lg">
        
        <h1 className="text-3xl font-bold mb-6 text-center">
          {mode === "login" ? "LOGIN" : "REGISTER"}
        </h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 mb-4 bg-white/20 rounded text-white placeholder-white/70 outline-none"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 mb-6 bg-white/20 rounded text-white placeholder-white/70 outline-none"
        />

        <button
          onClick={handleAuth}
          className="w-full bg-white text-black py-3 rounded-lg font-semibold hover:scale-105 transition"
        >
          {loading
            ? "PLEASE WAIT..."
            : mode === "login"
            ? "LOGIN"
            : "REGISTER"}
        </button>

        <button
          onClick={() => setMode(mode === "login" ? "register" : "login")}
          className="w-full mt-4 text-sm text-white/90 underline underline-offset-4"
        >
          {mode === "login"
            ? "New user? Create account"
            : "Already have an account? Login"}
        </button>
      </div>
    </div>
  );
};

export default Login;
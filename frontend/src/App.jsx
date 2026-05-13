import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import TrackQueue from "./pages/TrackQueue";
import Login from "./pages/Login";
import Admin from "./pages/Admin";

function App() {
  const token = localStorage.getItem("token");

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/dashboard"
          element={
            localStorage.getItem("token") ? (
              <Dashboard />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route
          path="/track"
          element={
            localStorage.getItem("token") ? (
              <TrackQueue />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route path="/login" element={<Login />} />

        <Route
          path="/admin"
          element={
            !localStorage.getItem("token") ? (
              <Navigate to="/login" />
            ) : localStorage.getItem("role") === "admin" ? (
              <Admin />
            ) : (
              <Navigate to="/dashboard" />
            )
          }
        />
      </Routes>
    </>
  );
}

export default App;
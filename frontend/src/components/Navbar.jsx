import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const isDev = import.meta.env.DEV;

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const handleResetSession = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <div className="fixed top-0 left-0 w-full z-50 px-8 py-4 flex justify-between items-center 
      bg-white/10 backdrop-blur-md">

      {/* Logo */}
      <h1 className="text-xl font-bold text-white tracking-wide">
        DIGITAL QUEUE
      </h1>

      {/* Links */}
      <div className="flex items-center gap-8 text-white/80 font-medium">

        <Link to="/" className="hover:text-white transition">
          Home
        </Link>

        {token && (
          <Link to="/dashboard" className="hover:text-white transition">
            Dashboard
          </Link>
        )}

        {token && (
          <Link to="/track" className="hover:text-white transition">
            Track Queue
          </Link>
        )}

        {token && role === "admin" && (
          <Link to="/admin" className="hover:text-white transition">
            Admin
          </Link>
        )}

      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        {isDev && (
          <button
            onClick={handleResetSession}
            className="px-3 py-2 bg-white/15 text-white rounded-lg text-xs font-semibold border border-white/30 hover:bg-white/25 transition"
          >
            Reset Session
          </button>
        )}
        {!token ? (
          <Link to="/login">
            <button className="px-5 py-2 bg-white text-black rounded-lg font-semibold hover:scale-105 transition">
              Login
            </button>
          </Link>
        ) : (
          <button
            onClick={handleLogout}
            className="px-5 py-2 bg-white text-black rounded-lg font-semibold hover:scale-105 transition"
          >
            Logout
          </button>
        )}
      </div>
    </div>
  );
};

export default Navbar;
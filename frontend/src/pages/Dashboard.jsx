import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";

const queueTypes = [
  { name: "HOSPITAL", icon: "🏥" },
  { name: "BANK", icon: "🏦" },
  { name: "EVENT", icon: "🎡" },
  { name: "SERVICE", icon: "🛠️" },
];

const Dashboard = () => {
  const [selectedQueue, setSelectedQueue] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleGenerateToken = async () => {
    console.log("🚀 BUTTON CLICKED");

    if (loading) return;

    if (!selectedQueue) {
      alert("Select a queue first");
      return;
    }

    try {
      setLoading(true);

      console.log("📤 Sending queueType:", selectedQueue);

      const res = await api.post("/tokens/generate", {
        queueType: selectedQueue,
      });

      console.log("✅ RESPONSE:", res.data);

      alert("Token generated ✅");

      // slight delay to ensure DB writes before navigation
      setTimeout(() => {
        navigate("/track");
      }, 500);

    } catch (err) {
      console.log("❌ ERROR:", err.response?.data || err.message);
      alert(err.response?.data?.msg || "Error generating token");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen text-white overflow-hidden">

      {/* Background */}
      <img
        src="/video-frame.jpg"
        className="absolute w-full h-full object-cover"
        style={{ zIndex: -2, opacity: 0.9 }}
      />

      <div
        className="absolute inset-0"
        style={{ zIndex: -1, background: "rgba(0,0,0,0.25)" }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto pt-32 px-6">

        <h1 className="text-4xl font-bold mb-4">DASHBOARD</h1>
        <p className="mb-8 text-white/80">
          Select a queue and generate your token
        </p>

        {/* Queue cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {queueTypes.map((q) => (
            <div
              key={q.name}
              onClick={() => {
                console.log("🟢 Selected:", q.name);
                setSelectedQueue(q.name);
              }}
              className={`p-6 rounded-xl cursor-pointer transition ${
                selectedQueue === q.name
                  ? "bg-white text-black"
                  : "bg-white/10 backdrop-blur-md hover:scale-105"
              }`}
            >
              <div className="text-3xl mb-2">{q.icon}</div>
              <p>{q.name}</p>
            </div>
          ))}
        </div>

        {/* Button */}
        <button
          onClick={handleGenerateToken}
          className="mt-10 px-6 py-3 bg-white text-black rounded-lg hover:scale-105 transition"
        >
          {loading ? "Generating..." : "Generate Token"}
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
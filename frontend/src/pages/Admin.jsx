import { useEffect, useState } from "react";
import { api, getAuthHeader } from "../api";

const queueTypes = ["HOSPITAL", "BANK", "EVENT", "SERVICE"];

const Admin = () => {
  const [loading, setLoading] = useState(false);
  const [selectedQueue, setSelectedQueue] = useState("HOSPITAL");
  const [snapshot, setSnapshot] = useState([]);

  const fetchSnapshot = async () => {
    try {
      const res = await api.get("/tokens/snapshot", {
        headers: getAuthHeader(),
      });
      setSnapshot(res.data || []);
    } catch (err) {
      console.log(err);
      setSnapshot([]);
    }
  };

  const handleNext = async () => {
    if (loading) return;
    try {
      setLoading(true);

      await api.post(
        "/tokens/next",
        { queueType: selectedQueue },
        {
          headers: getAuthHeader(),
        }
      );

      alert(`Moved ${selectedQueue} queue to next token`);
      fetchSnapshot();
    } catch (err) {
      alert(err.response?.data?.msg || "Failed to move queue");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSnapshot();
  }, []);

  return (
    <div className="relative min-h-screen pt-32 px-6 text-white overflow-hidden">

      {/* Background Image (same as dashboard) */}
      <img
        src="/video-frame.jpg"
        alt=""
        className="absolute top-0 left-0 w-full h-full object-cover"
        style={{ zIndex: -2, opacity: 0.9 }}
      />

      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{ zIndex: -1, background: "rgba(0,0,0,0.2)" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold mb-8">ADMIN PANEL</h1>

        {/* Queue Selector */}
        <div className="mb-6">
          <label className="block mb-2 text-lg">Select Queue</label>
          <select
            value={selectedQueue}
            onChange={(e) => setSelectedQueue(e.target.value)}
            className="px-4 py-2 rounded text-black"
          >
            {queueTypes.map((queue) => (
              <option key={queue} value={queue}>
                {queue}
              </option>
            ))}
          </select>
        </div>

        {/* Button */}
        <button
          onClick={handleNext}
          className="px-6 py-3 bg-white text-black rounded hover:scale-105 transition"
        >
          {loading ? "PLEASE WAIT..." : "NEXT TOKEN"}
        </button>

        {/* Snapshot Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {snapshot.length === 0 ? (
            <p className="text-white/70">No queue data available</p>
          ) : (
            snapshot.map((row) => (
              <div
                key={row.queueType}
                className="bg-white/10 backdrop-blur-md rounded-xl p-6"
              >
                <p className="text-xl font-semibold mb-2">
                  {row.queueType}
                </p>
                <p>Total Tokens: {row.totalTokens}</p>
                <p>Current Serving: {row.currentServing}</p>
                <p>Last Token: {row.lastTokenNumber}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;
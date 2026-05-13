import { useEffect, useState } from "react";
import { api } from "../api";

const TrackQueue = () => {
  const [grouped, setGrouped] = useState({});

  const fetchTokens = async () => {
    try {
      const res = await api.get("/tokens/my");

      console.log("TOKENS:", res.data); // 🔍 debug

      const tokens = res.data;

      // GROUP BY QUEUE TYPE
      const groupedData = {};

      tokens.forEach((t) => {
        if (!groupedData[t.queueType]) {
          groupedData[t.queueType] = [];
        }
        groupedData[t.queueType].push(t);
      });

      setGrouped(groupedData);

    } catch (err) {
      console.log("ERROR FETCHING TOKENS:", err);
    }
  };

  useEffect(() => {
    fetchTokens();

    //  AUTO REFRESH (VERY IMPORTANT)
    const interval = setInterval(fetchTokens, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen text-white">

      {/* Background */}
      <img
        src="/video-frame.jpg"
        className="absolute w-full h-full object-cover"
        style={{ zIndex: -2 }}
      />
      <div className="absolute inset-0 bg-black/30 z-[-1]" />

      <div className="pt-28 px-6 max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-10 text-center">
          TRACK QUEUE
        </h1>

        {Object.keys(grouped).length === 0 ? (
          <p className="text-center">No tokens found</p>
        ) : (
          Object.keys(grouped).map((queue) => (
            <div key={queue} className="mb-10">

              {/* Queue Title */}
              <h2 className="text-2xl font-bold mb-4">
                {queue}
              </h2>

              <div className="grid md:grid-cols-2 gap-4">
                {grouped[queue].map((t) => {
                  const peopleAhead = t.tokenNumber - t.currentServing;

                  return (
                    <div
                      key={t._id}
                      className="bg-white/10 backdrop-blur-md p-5 rounded-xl"
                    >
                      <p className="text-xl font-bold">
                        Token: {t.tokenNumber}
                      </p>

                      <p>Serving: {t.currentServing}</p>

                      <p>
                        {peopleAhead > 0
                          ? `${peopleAhead} ahead`
                          : "It's your turn!"}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TrackQueue;
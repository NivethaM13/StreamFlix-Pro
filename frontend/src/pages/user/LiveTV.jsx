import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { getLiveStreams } from "../../services/liveStreamService";

function LiveTV() {
  const [streams, setStreams] = useState([]);

  useEffect(() => {
    loadStreams();
  }, []);

  const loadStreams = async () => {
    try {
      const data = await getLiveStreams();
      setStreams(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load live streams");
    }
  };

    return (
    <div className="min-h-screen bg-black text-white p-10">

      <div className="flex items-center justify-between mb-10">
        <h1 className="text-5xl font-bold">
          📺 Live TV & Live Events
        </h1>

        <span className="bg-red-600 px-4 py-2 rounded-full font-semibold">
          LIVE NOW
        </span>
      </div>

      {streams.length === 0 ? (
        <div className="text-center text-gray-400 text-2xl mt-20">
          No Live Streams Available
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {streams.map((stream) => (

            <div
              key={stream.id}
              className="bg-zinc-900 rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition duration-300"
            >

              <img
                src={
                  stream.thumbnail_url ||
                  "https://placehold.co/600x350?text=Live+TV"
                }
                alt={stream.title}
                className="w-full h-56 object-cover"
              />

              <div className="p-5">

                <div className="flex justify-between items-center">

                  <h2 className="text-2xl font-bold">
                    {stream.title}
                  </h2>

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-bold ${
                      stream.status === "Live"
                        ? "bg-red-600"
                        : stream.status === "Upcoming"
                        ? "bg-yellow-500 text-black"
                        : "bg-gray-600"
                    }`}
                  >
                    {stream.status}
                  </span>

                </div>

                <p className="text-gray-400 mt-3">
                  {stream.description}
                </p>

                <div className="mt-4 space-y-2">

                  <p>
                    <strong>Type:</strong>{" "}
                    {stream.stream_type}
                  </p>

                  <p>
                    <strong>Starts:</strong>{" "}
                    {new Date(stream.start_time).toLocaleString()}
                  </p>

                  <p>
                    <strong>Ends:</strong>{" "}
                    {new Date(stream.end_time).toLocaleString()}
                  </p>

                </div>

                <a
                  href={stream.stream_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block mt-6 text-center bg-red-600 hover:bg-red-700 py-3 rounded-lg text-lg font-semibold"
                >
                  ▶ Watch Live
                </a>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}

export default LiveTV;
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import {
  getLiveStreams,
  deleteLiveStream,
} from "../../services/liveStreamService";

import { useAuth } from "../../context/AuthContext";

function LiveStreams() {
  const { user } = useAuth();

  const [streams, setStreams] = useState([]);

  const basePath =
    user?.role === "CONTENT_MANAGER"
      ? "/manager/live-streams"
      : "/admin/live-streams";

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

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this live stream?")) return;

    try {
      await deleteLiveStream(id);
      toast.success("Live stream deleted");
      loadStreams();
    } catch (error) {
      console.error(error);
      toast.error("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <div className="flex justify-between items-center mb-10">

        <h1 className="text-4xl font-bold">
          Live TV & Live Events
        </h1>

        <Link
          to={`${basePath}/add`}
          className="bg-red-600 px-5 py-3 rounded-lg"
        >
          + Add Live Stream
        </Link>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {streams.map((stream) => (

          <div
            key={stream.id}
            className="bg-zinc-900 rounded-xl overflow-hidden"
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

              <h2 className="text-2xl font-bold">
                {stream.title}
              </h2>

              <p className="text-gray-400 mt-2">
                {stream.description}
              </p>

              <div className="mt-4 space-y-2">

                <p>
                  <strong>Type:</strong> {stream.stream_type}
                </p>

                <p>
                  <strong>Status:</strong> {stream.status}
                </p>

              </div>

              <div className="flex gap-3 mt-6">

                <Link
                  to={`${basePath}/edit/${stream.id}`}
                  className="flex-1 bg-blue-600 py-2 rounded text-center"
                >
                  Edit
                </Link>

                <button
                  onClick={() => handleDelete(stream.id)}
                  className="flex-1 bg-red-600 py-2 rounded"
                >
                  Delete
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default LiveStreams;
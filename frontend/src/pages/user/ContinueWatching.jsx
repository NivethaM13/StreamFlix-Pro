import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  getWatchSync,
} from "../../services/watchSyncService";

function ContinueWatching() {
  // Replace with logged-in user later
  const userId = 1;

  const [items, setItems] = useState([]);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const data = await getWatchSync(userId);
      setItems(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load watch progress");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-10">
        Continue Watching
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {items.map((item) => (

          <div
            key={item.id}
            className="bg-zinc-900 rounded-xl p-6"
          >

            <h2 className="text-2xl font-bold text-red-500">
              Content #{item.content_id}
            </h2>

            <p className="mt-4">
              Last Device:
              {" "}
              <strong>{item.device_name}</strong>
            </p>

            <p className="mt-2">
              Playback Position:
              {" "}
              {item.playback_position.toFixed(0)} sec
            </p>

            <p className="mt-2">
              Progress:
              {" "}
              {item.progress_percentage.toFixed(1)}%
            </p>

            <div className="w-full bg-zinc-700 rounded-full h-3 mt-4">

              <div
                className="bg-red-600 h-3 rounded-full"
                style={{
                  width: `${item.progress_percentage}%`,
                }}
              />

            </div>

            <button
              className="mt-6 w-full bg-red-600 hover:bg-red-700 py-3 rounded-lg"
            >
              Resume Watching
            </button>

          </div>

        ))}

        {items.length === 0 && (
          <div className="col-span-full text-center text-zinc-400 py-10">
            No continue watching items available.
          </div>
        )}

      </div>

    </div>
  );
}

export default ContinueWatching;
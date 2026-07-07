import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  getWatchlist,
  removeFromWatchlist,
} from "../../services/watchlistService";

function Watchlist() {
  const [watchlist, setWatchlist] = useState([]);

  // Replace with logged-in user later
  const userId = 1;

  useEffect(() => {
    loadWatchlist();
  }, []);

  const loadWatchlist = async () => {
    try {
      const data = await getWatchlist(userId);
      setWatchlist(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load watchlist");
    }
  };

  const handleRemove = async (watchlistId) => {
    try {
      await removeFromWatchlist(watchlistId);
      toast.success("Removed from Watchlist");
      loadWatchlist();
    } catch (error) {
      console.error(error);
      toast.error("Failed to remove");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-4xl font-bold mb-8">
        ❤️ My Watchlist
      </h1>

      {watchlist.length === 0 ? (
        <p className="text-gray-400">
          Your watchlist is empty.
        </p>
      ) : (
        <div className="space-y-4">
          {watchlist.map((item) => (
            <div
              key={item.id}
              className="bg-zinc-900 rounded-xl p-5 flex justify-between items-center"
            >
              <div>
                <h2 className="text-xl font-bold">
                  Content ID: {item.content_id}
                </h2>

                <p className="text-gray-400">
                  Watchlist ID: {item.id}
                </p>
              </div>

              <button
                onClick={() => handleRemove(item.id)}
                className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Watchlist;
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import { getWatchHistory } from "../../services/watchHistoryService";
import { useAuth } from "../../context/AuthContext";

function ContinueWatchingSection() {
  const [history, setHistory] = useState([]);

  const { user } = useAuth();

  useEffect(() => {
    if (user?.id) {
      loadHistory();
    }
  }, [user]);

  const loadHistory = async () => {
    try {
      const data = await getWatchHistory(user.id);

      const filtered = data.filter(
        (item) => item.completed === 0
      );

      setHistory(filtered);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load Continue Watching");
    }
  };

  if (!user || history.length === 0) {
    return null;
  }

  return (
    <section className="px-10 mt-12">
      <h2 className="text-3xl font-bold text-white mb-6">
        Continue Watching
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {history.map((item) => {
          const progress = Math.min(
            (item.watched_seconds /
              (item.content.duration_minutes * 60)) *
              100,
            100
          );

          return (
            <Link
              key={item.id}
              to={`/watch/${item.content.id}`}
              className="bg-zinc-900 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300"
            >
              <img
                src={item.content.poster_url}
                alt={item.content.title}
                className="w-full h-64 object-cover"
              />

              <div className="p-4">
                <h3 className="text-xl font-bold text-white">
                  {item.content.title}
                </h3>

                <p className="text-gray-400 mt-2">
                  {item.content.language} •{" "}
                  {item.content.release_year}
                </p>

                <div className="w-full bg-zinc-700 rounded-full h-2 mt-4">
                  <div
                    className="bg-red-600 h-2 rounded-full"
                    style={{
                      width: `${progress}%`,
                    }}
                  />
                </div>

                <p className="text-gray-400 text-sm mt-2">
                  {Math.round(progress)}% Watched
                </p>

                <button className="mt-5 w-full bg-red-600 hover:bg-red-700 py-2 rounded-lg">
                  ▶ Resume
                </button>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default ContinueWatchingSection;
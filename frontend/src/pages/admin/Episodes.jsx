import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import {
  getEpisodes,
  deleteEpisode,
} from "../../services/episodeService";

import { useAuth } from "../../context/AuthContext";

function Episodes() {
  const { user } = useAuth();

  const [episodes, setEpisodes] = useState([]);

  const basePath =
    user?.role === "CONTENT_MANAGER"
      ? "/manager/episodes"
      : "/admin/episodes";

  useEffect(() => {
    loadEpisodes();
  }, []);

  const loadEpisodes = async () => {
    try {
      const data = await getEpisodes();
      setEpisodes(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load episodes");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this episode?")) return;

    try {
      await deleteEpisode(id);
      toast.success("Episode deleted successfully");
      loadEpisodes();
    } catch (error) {
      console.error(error);
      toast.error("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold">
          Episode Management
        </h1>

        <Link
          to={`${basePath}/add`}
          className="bg-red-600 px-5 py-3 rounded-lg hover:bg-red-700"
        >
          + Add Episode
        </Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {episodes.map((episode) => (
          <div
            key={episode.id}
            className="bg-zinc-900 rounded-xl p-6"
          >
            <h2 className="text-2xl font-bold text-red-500">
              {episode.title}
            </h2>

            <p className="mt-3">
              Episode {episode.episode_number}
            </p>

            <p className="text-gray-400 mt-2">
              {episode.description}
            </p>

            <div className="flex gap-3 mt-6">
              <Link
                to={`${basePath}/edit/${episode.id}`}
                className="flex-1 bg-blue-600 py-2 rounded text-center"
              >
                Edit
              </Link>

              <button
                onClick={() => handleDelete(episode.id)}
                className="flex-1 bg-red-600 py-2 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Episodes;
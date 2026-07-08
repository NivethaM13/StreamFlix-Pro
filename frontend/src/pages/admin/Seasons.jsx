import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import {
  getSeasons,
  deleteSeason,
} from "../../services/seasonService";

import { useAuth } from "../../context/AuthContext";

function Seasons() {
  const { user } = useAuth();

  const [seasons, setSeasons] = useState([]);

  const basePath =
    user?.role === "CONTENT_MANAGER"
      ? "/manager/seasons"
      : "/admin/seasons";

  useEffect(() => {
    loadSeasons();
  }, []);

  const loadSeasons = async () => {
    try {
      const data = await getSeasons();
      setSeasons(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load seasons");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this season?")) return;

    try {
      await deleteSeason(id);
      toast.success("Season deleted successfully");
      loadSeasons();
    } catch (error) {
      console.error(error);
      toast.error("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <div className="flex justify-between items-center mb-10">

        <h1 className="text-4xl font-bold">
          Season Management
        </h1>

        <Link
          to={`${basePath}/add`}
          className="bg-red-600 px-5 py-3 rounded-lg hover:bg-red-700"
        >
          + Add Season
        </Link>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {seasons.map((season) => (

          <div
            key={season.id}
            className="bg-zinc-900 rounded-xl p-6"
          >

            <h2 className="text-2xl font-bold text-red-500">
              {season.title}
            </h2>

            <p className="mt-3">
              Season {season.season_number}
            </p>

            <p className="text-gray-400 mt-2">
              {season.description}
            </p>

            <div className="flex gap-3 mt-6">

              <Link
                to={`${basePath}/edit/${season.id}`}
                className="flex-1 bg-blue-600 py-2 rounded text-center"
              >
                Edit
              </Link>

              <button
                onClick={() => handleDelete(season.id)}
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

export default Seasons;
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import {
  getGenres,
  deleteGenre,
} from "../../services/genreService";

import { useAuth } from "../../context/AuthContext";

function Genres() {
  const { user } = useAuth();

  const [genres, setGenres] = useState([]);

  const basePath =
    user?.role === "CONTENT_MANAGER"
      ? "/manager/genres"
      : "/admin/genres";

  useEffect(() => {
    loadGenres();
  }, []);

  const loadGenres = async () => {
    try {
      const data = await getGenres();
      setGenres(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load genres");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this genre?")) return;

    try {
      await deleteGenre(id);
      toast.success("Genre deleted successfully");
      loadGenres();
    } catch (error) {
      console.error(error);
      toast.error("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold">
          Genre Management
        </h1>

        <Link
          to={`${basePath}/add`}
          className="bg-red-600 px-5 py-3 rounded-lg hover:bg-red-700"
        >
          + Add Genre
        </Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {genres.map((genre) => (
          <div
            key={genre.id}
            className="bg-zinc-900 rounded-xl p-6"
          >
            <h2 className="text-2xl font-bold text-red-500">
              {genre.name}
            </h2>

            <p className="text-gray-400 mt-4">
              {genre.description}
            </p>

            <div className="flex gap-3 mt-6">
              <Link
                to={`${basePath}/edit/${genre.id}`}
                className="flex-1 bg-blue-600 py-2 rounded text-center"
              >
                Edit
              </Link>

              <button
                onClick={() => handleDelete(genre.id)}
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

export default Genres;
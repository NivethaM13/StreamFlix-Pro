import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import { useAuth } from "../../context/AuthContext";
import { getRecommendedMovies } from "../../services/recommendationService";

function AIRecommendedMovies() {
  const [movies, setMovies] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    if (user?.id) {
      loadRecommendations();
    }
  }, [user]);

  const loadRecommendations = async () => {
    try {
      const data = await getRecommendedMovies(user.id);
      setMovies(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load recommendations");
    }
  };

  if (!user || movies.length === 0) return null;

  return (
    <section className="px-10 mt-12">
      <h2 className="text-3xl font-bold text-white mb-6">
        🤖 Recommended For You
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {movies.map((movie) => (
          <Link
            key={movie.id}
            to={`/movie/${movie.id}`}
            className="bg-zinc-900 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300"
          >
            <img
              src={movie.poster_url}
              alt={movie.title}
              className="w-full h-64 object-cover"
            />

            <div className="p-4">
              <h3 className="text-white text-xl font-bold">
                {movie.title}
              </h3>

              <p className="text-gray-400 text-sm mt-2">
                {movie.language} • {movie.release_year}
              </p>

              <button className="mt-4 w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg">
                View Details
              </button>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default AIRecommendedMovies;
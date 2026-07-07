import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import { addToWatchlist } from "../../services/watchlistService";
import { addFavorite } from "../../services/favoriteService";
import { useAuth } from "../../context/AuthContext";

import {
  getMovies,
  searchMovies,
  getMoviesByGenre,
  getMoviesByLanguage,
  getMoviesByYear,
} from "../../services/movieService";

function RecommendedMovies() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [language, setLanguage] = useState("");
  const [year, setYear] = useState("");

  const { user } = useAuth();

  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = async () => {
    try {
      const data = await getMovies();
      setMovies(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load movies");
    }
  };

  const handleSearch = async (value) => {
    setSearch(value);

    try {
      if (value.trim() === "") {
        loadMovies();
        return;
      }

      const data = await searchMovies(value);
      setMovies(data);
    } catch (error) {
      console.error(error);
      toast.error("Search failed");
    }
  };

  const handleGenreChange = async (genreId) => {
    setGenre(genreId);

    try {
      if (genreId === "") {
        loadMovies();
        return;
      }

      const data = await getMoviesByGenre(genreId);
      setMovies(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to filter by genre");
    }
  };

  const handleLanguageChange = async (selectedLanguage) => {
    setLanguage(selectedLanguage);

    try {
      if (selectedLanguage === "") {
        loadMovies();
        return;
      }

      const data = await getMoviesByLanguage(selectedLanguage);
      setMovies(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to filter by language");
    }
  };

  const handleYearChange = async (selectedYear) => {
    setYear(selectedYear);

    try {
      if (selectedYear === "") {
        loadMovies();
        return;
      }

      const data = await getMoviesByYear(selectedYear);
      setMovies(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to filter by year");
    }
  };

  const handleAddToWatchlist = async (contentId) => {
    if (!user) {
      toast.error("Please login first");
      return;
    }

    try {
      await addToWatchlist({
        user_id: user.id,
        content_id: contentId,
      });

      toast.success("Added to Watchlist ❤️");
    } catch (error) {
      console.error(error);
      toast.error("Failed to add to watchlist");
    }
  };

  const handleAddFavorite = async (contentId) => {
    if (!user) {
      toast.error("Please login first");
      return;
    }

    try {
      await addFavorite({
        user_id: user.id,
        content_id: contentId,
      });

      toast.success("Added to Favorites ⭐");
    } catch (error) {
      console.error(error);
      toast.error("Failed to add to favorites");
    }
  };

  return (
    <section className="px-10 mt-10">
      <h2 className="text-3xl font-bold text-white mb-6">
        Recommended For You
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <input
          type="text"
          placeholder="🔍 Search movies..."
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          className="p-4 rounded-lg bg-zinc-800 text-white border border-zinc-700"
        />

        <select
          value={genre}
          onChange={(e) => handleGenreChange(e.target.value)}
          className="p-4 rounded-lg bg-zinc-800 text-white border border-zinc-700"
        >
          <option value="">All Genres</option>
          <option value="1">Action & Adventure</option>
          <option value="2">Comedy</option>
          <option value="3">Horror</option>
          <option value="4">Romance</option>
          <option value="5">Sci-Fi</option>
        </select>

        <select
          value={language}
          onChange={(e) => handleLanguageChange(e.target.value)}
          className="p-4 rounded-lg bg-zinc-800 text-white border border-zinc-700"
        >
          <option value="">All Languages</option>
          <option value="English">English</option>
          <option value="Tamil">Tamil</option>
          <option value="Hindi">Hindi</option>
          <option value="Telugu">Telugu</option>
          <option value="Malayalam">Malayalam</option>
        </select>

        <select
          value={year}
          onChange={(e) => handleYearChange(e.target.value)}
          className="p-4 rounded-lg bg-zinc-800 text-white border border-zinc-700"
        >
          <option value="">All Years</option>
          <option value="2026">2026</option>
          <option value="2025">2025</option>
          <option value="2024">2024</option>
          <option value="2023">2023</option>
          <option value="2022">2022</option>
          <option value="2021">2021</option>
          <option value="2020">2020</option>
        </select>
      </div>

      {movies.length === 0 ? (
        <div className="text-center text-gray-400 text-xl py-10">
          No movies found
        </div>
      ) : (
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

                <div className="mt-4 flex gap-2">
                  <button
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg"
                  >
                    View Details
                  </button>

                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      handleAddToWatchlist(movie.id);
                    }}
                    className="px-4 bg-pink-600 hover:bg-pink-700 text-white rounded-lg"
                    title="Add to Watchlist"
                  >
                    ❤️
                  </button>

                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      handleAddFavorite(movie.id);
                    }}
                    className="px-4 bg-yellow-500 hover:bg-yellow-600 text-black rounded-lg"
                    title="Add to Favorites"
                  >
                    ⭐
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

export default RecommendedMovies;
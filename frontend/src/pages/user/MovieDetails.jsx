import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import toast from "react-hot-toast";

import MovieReviews from "../../components/user/MovieReviews";

import { getMovieById } from "../../services/movieService";
import { addDownload } from "../../services/downloadService";
import { useAuth } from "../../context/AuthContext";

function MovieDetails() {
  const { id } = useParams();

  const { user } = useAuth();

  const [movie, setMovie] = useState(null);

  useEffect(() => {
    loadMovie();
  }, [id]);

  const loadMovie = async () => {
    try {
      const data = await getMovieById(id);
      setMovie(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load movie");
    }
  };

  const handleDownload = async () => {
    if (!user?.id) {
      toast.error("Please login first");
      return;
    }

    try {
      await addDownload({
        user_id: user.id,
        content_id: movie.id,
      });

      toast.success("Movie added to Downloads");
    } catch (error) {
      console.error(error);
      toast.error("Download failed");
    }
  };

  if (!movie) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center text-2xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <div className="max-w-6xl mx-auto">

        <div className="grid md:grid-cols-2 gap-10">

          <img
            src={movie.poster_url}
            alt={movie.title}
            className="rounded-xl w-full h-auto object-cover"
          />

          <div>
            <h1 className="text-5xl font-bold mb-6">
              {movie.title}
            </h1>

            <p className="text-gray-300 leading-7">
              {movie.description}
            </p>

            <div className="mt-8 space-y-3 text-lg">
              <p>
                <strong>Type:</strong> {movie.content_type}
              </p>

              <p>
                <strong>Language:</strong> {movie.language}
              </p>

              <p>
                <strong>Release Year:</strong> {movie.release_year}
              </p>

              <p>
                <strong>Duration:</strong> {movie.duration_minutes} minutes
              </p>

              <p>
                <strong>Age Rating:</strong> {movie.age_rating}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">

              <Link
                to={`/watch/${movie.id}`}
                className="bg-red-600 hover:bg-red-700 px-8 py-4 rounded-xl text-xl font-semibold transition"
              >
                ▶ Play Movie
              </Link>

              <button
                onClick={handleDownload}
                className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl text-xl font-semibold transition"
              >
                ⬇ Download
              </button>

              <Link
                to="/user"
                className="bg-zinc-700 hover:bg-zinc-600 px-8 py-4 rounded-xl text-xl font-semibold transition"
              >
                ← Back
              </Link>

            </div>

          </div>

        </div>

        <MovieReviews contentId={movie.id} />

      </div>
    </div>
  );
}

export default MovieDetails;
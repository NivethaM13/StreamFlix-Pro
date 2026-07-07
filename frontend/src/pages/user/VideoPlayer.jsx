import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";

import { getMovieById } from "../../services/movieService";
import {
  saveWatchHistory,
  getWatchHistory,
} from "../../services/watchHistoryService";

function VideoPlayer() {
  const { id } = useParams();

  const videoRef = useRef(null);

  const [movie, setMovie] = useState(null);

  // ⚠️ Replace this with the logged-in user's ID later
  const userId = 1;

  useEffect(() => {
    loadMovie();
    loadWatchHistory();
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

  const loadWatchHistory = async () => {
    try {
      const history = await getWatchHistory(userId);

      const current = history.find(
        (item) => item.content_id === Number(id)
      );

      if (current && videoRef.current) {
        videoRef.current.currentTime = current.watched_seconds;
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleTimeUpdate = async () => {
    if (!videoRef.current) return;

    try {
      await saveWatchHistory({
        user_id: userId,
        content_id: Number(id),
        watched_seconds: videoRef.current.currentTime,
        completed: videoRef.current.ended ? 1 : 0,
      });
    } catch (error) {
      console.error(error);
    }
  };

  if (!movie) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-6">
        {movie.title}
      </h1>

      <video
        ref={videoRef}
        controls
        autoPlay
        onTimeUpdate={handleTimeUpdate}
        className="w-full rounded-xl"
      >
        <source src={movie.video_url} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}

export default VideoPlayer;
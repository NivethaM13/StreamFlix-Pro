import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";

import PinVerificationModal from "../../components/user/PinVerificationModal";

import { getMovieById } from "../../services/movieService";
import { getParentalControls } from "../../services/parentalControlService";

import {
  saveWatchHistory,
  getWatchHistory,
} from "../../services/watchHistoryService";

function VideoPlayer() {
  const { id } = useParams();

  const videoRef = useRef(null);

  const [movie, setMovie] = useState(null);
  const [showPinModal, setShowPinModal] = useState(false);
  const [verified, setVerified] = useState(false);

  // Replace later with logged-in user ID
  const userId = 1;

  useEffect(() => {
    loadMovie();
    loadWatchHistory();
  }, [id]);

  const loadMovie = async () => {
    try {
      const data = await getMovieById(id);
      setMovie(data);

      // If not Adult content, allow immediately
      if (data.age_rating !== "A") {
        setVerified(true);
      } else {
        setShowPinModal(true);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to load movie");
    }
  };

  const verifyPin = async (enteredPin) => {
    try {
      const controls = await getParentalControls();

      if (controls.length === 0) {
        setVerified(true);
        setShowPinModal(false);
        return;
      }

      if (controls[0].pin === enteredPin) {
        toast.success("PIN Verified");
        setVerified(true);
        setShowPinModal(false);
      } else {
        toast.error("Incorrect PIN");
      }
    } catch (error) {
      console.error(error);
      toast.error("Verification failed");
    }
  };

  const loadWatchHistory = async () => {
    try {
      const history = await getWatchHistory(userId);

      const current = history.find(
        (item) => item.content_id === Number(id)
      );

      if (current && videoRef.current) {
        videoRef.current.currentTime =
          current.watched_seconds;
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

      {verified ? (
        <video
          ref={videoRef}
          controls
          autoPlay
          onTimeUpdate={handleTimeUpdate}
          className="w-full rounded-xl"
        >
          <source
            src={movie.video_url}
            type="video/mp4"
          />

          Your browser does not support the video tag.
        </video>
      ) : (
        <div className="text-center mt-20 text-xl text-red-500">
          🔒 This content is protected by Parental Controls.
        </div>
      )}

      <PinVerificationModal
        isOpen={showPinModal}
        onClose={() => setShowPinModal(false)}
        onVerify={verifyPin}
      />

    </div>
  );
}

export default VideoPlayer;
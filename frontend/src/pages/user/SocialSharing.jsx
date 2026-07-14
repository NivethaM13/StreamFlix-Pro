import { useState } from "react";
import toast from "react-hot-toast";
import { createShare } from "../../services/socialShareService";

function SocialSharing() {
  const [contentId, setContentId] = useState("");
  const [movieUrl, setMovieUrl] = useState("");

  const userId = 1;

  const share = async (platform) => {
    if (!movieUrl) {
      toast.error("Enter Movie URL");
      return;
    }

    try {
      await createShare({
        user_id: userId,
        content_id: Number(contentId),
        platform,
        shared_url: movieUrl,
      });

      if (platform === "WhatsApp") {
        window.open(
          `https://wa.me/?text=${encodeURIComponent(movieUrl)}`,
          "_blank"
        );
      }

      if (platform === "Facebook") {
        window.open(
          `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(movieUrl)}`,
          "_blank"
        );
      }

      if (platform === "X") {
        window.open(
          `https://twitter.com/intent/tweet?url=${encodeURIComponent(movieUrl)}`,
          "_blank"
        );
      }

      toast.success(`Shared via ${platform}`);
    } catch {
      toast.error("Share failed");
    }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(movieUrl);
      toast.success("Link copied");
    } catch {
      toast.error("Copy failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-8">
        Social Sharing
      </h1>

      <div className="bg-zinc-900 rounded-xl p-6 max-w-xl">

        <input
          type="number"
          placeholder="Content ID"
          value={contentId}
          onChange={(e) => setContentId(e.target.value)}
          className="w-full bg-zinc-800 p-3 rounded mb-4"
        />

        <input
          type="text"
          placeholder="Movie / Trailer URL"
          value={movieUrl}
          onChange={(e) => setMovieUrl(e.target.value)}
          className="w-full bg-zinc-800 p-3 rounded mb-6"
        />

        <div className="grid grid-cols-2 gap-4">

          <button
            onClick={() => share("WhatsApp")}
            className="bg-green-600 p-3 rounded"
          >
            WhatsApp
          </button>

          <button
            onClick={() => share("Facebook")}
            className="bg-blue-600 p-3 rounded"
          >
            Facebook
          </button>

          <button
            onClick={() => share("X")}
            className="bg-sky-500 p-3 rounded"
          >
            X
          </button>

          <button
            onClick={copyLink}
            className="bg-gray-700 p-3 rounded"
          >
            Copy Link
          </button>

        </div>

      </div>

    </div>
  );
}

export default SocialSharing;
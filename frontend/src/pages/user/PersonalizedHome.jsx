import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { getPersonalizedHome } from "../../services/personalizedHomeService";

function PersonalizedHome() {
  // Replace with logged-in user later
  const userId = 1;

  const [data, setData] = useState(null);

  useEffect(() => {
    loadHome();
  }, []);

  const loadHome = async () => {
    try {
      const response = await getPersonalizedHome(userId);
      setData(response);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load personalized homepage");
    }
  };

  if (!data) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading...
      </div>
    );
  }

  const renderCards = (title, items, color = "text-red-500") => (
    <div className="mb-10">
      <h2 className={`text-3xl font-bold mb-5 ${color}`}>
        {title}
      </h2>

      <div className="flex gap-5 overflow-x-auto pb-2">

        {items.length > 0 ? (
          items.map((item, index) => (
            <div
              key={index}
              className="min-w-[250px] bg-zinc-900 rounded-xl p-5 hover:scale-105 transition"
            >
              <h3 className="text-xl font-bold">
                {item.title ||
                  item.name ||
                  item.content_title ||
                  `Content #${item.content_id || item.id}`}
              </h3>

              {item.genre && (
                <p className="text-gray-400 mt-2">
                  {item.genre}
                </p>
              )}

              {item.progress_percentage && (
                <>
                  <p className="mt-3">
                    {item.progress_percentage}% Watched
                  </p>

                  <div className="w-full bg-zinc-700 rounded-full h-2 mt-2">
                    <div
                      className="bg-red-600 h-2 rounded-full"
                      style={{
                        width: `${item.progress_percentage}%`,
                      }}
                    />
                  </div>
                </>
              )}
            </div>
          ))
        ) : (
          <p className="text-gray-400">
            No data available.
          </p>
        )}

      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-white">

      <div
        className="h-[420px] flex items-center px-16 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba')",
        }}
      >
        <div className="bg-black/60 p-8 rounded-xl max-w-xl">
          <h1 className="text-6xl font-bold mb-4">
            Welcome Back 👋
          </h1>

          <p className="text-xl text-gray-300">
            Your AI Personalized StreamFlix Homepage
          </p>
        </div>
      </div>

      <div className="p-10">

        {renderCards(
          "Recommended For You",
          data.home_feed
        )}

        {renderCards(
          "Continue Watching",
          data.continue_watching,
          "text-yellow-400"
        )}

        {renderCards(
          "Trending Now",
          data.trending,
          "text-green-400"
        )}

        {renderCards(
          "Based On Your Favorites",
          data.favorites,
          "text-pink-400"
        )}

        {renderCards(
          "Recommended Categories",
          data.recommended_categories,
          "text-blue-400"
        )}

      </div>

    </div>
  );
}

export default PersonalizedHome;
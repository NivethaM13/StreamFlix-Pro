import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";

import {
  getFavorites,
  removeFavorite,
} from "../../services/favoriteService";

function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    if (user?.id) {
      loadFavorites();
    }
  }, [user]);

  const loadFavorites = async () => {
    try {
      const data = await getFavorites(user.id);
      setFavorites(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load favorites");
    }
  };

  const handleRemove = async (favoriteId) => {
    try {
      await removeFavorite(favoriteId);
      toast.success("Removed from Favorites");
      loadFavorites();
    } catch (error) {
      console.error(error);
      toast.error("Failed to remove favorite");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-4xl font-bold mb-8">
        ⭐ My Favorites
      </h1>

      {favorites.length === 0 ? (
        <p className="text-gray-400 text-lg">
          No favorite movies yet.
        </p>
      ) : (
        <div className="space-y-4">
          {favorites.map((item) => (
            <div
              key={item.id}
              className="bg-zinc-900 rounded-xl p-5 flex justify-between items-center"
            >
              <div>
                <h2 className="text-xl font-bold">
                  Content ID: {item.content_id}
                </h2>

                <p className="text-gray-400">
                  Favorite ID: {item.id}
                </p>
              </div>

              <button
                onClick={() => handleRemove(item.id)}
                className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;
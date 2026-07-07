import api from "./api";

// Add to Favorites
export const addFavorite = async (data) => {
  const response = await api.post("/favorites/", data);
  return response.data;
};

// Get Favorites
export const getFavorites = async (userId) => {
  const response = await api.get(`/favorites/${userId}`);
  return response.data;
};

// Remove Favorite
export const removeFavorite = async (favoriteId) => {
  const response = await api.delete(`/favorites/${favoriteId}`);
  return response.data;
};
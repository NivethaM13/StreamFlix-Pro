import api from "./api";

// Add to Watchlist
export const addToWatchlist = async (data) => {
  const response = await api.post("/watchlist/", data);
  return response.data;
};

// Get Watchlist
export const getWatchlist = async (userId) => {
  const response = await api.get(`/watchlist/${userId}`);
  return response.data;
};

// Remove from Watchlist
export const removeFromWatchlist = async (watchlistId) => {
  const response = await api.delete(`/watchlist/${watchlistId}`);
  return response.data;
};
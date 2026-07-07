import api from "./api";

// Save Watch History
export const saveWatchHistory = async (data) => {
  const response = await api.post("/watch-history/", data);
  return response.data;
};

// Get Continue Watching
export const getWatchHistory = async (userId) => {
  const response = await api.get(`/watch-history/${userId}`);
  return response.data;
};
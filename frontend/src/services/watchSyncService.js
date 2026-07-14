import api from "./api";

// Get watch sync records for a user
export const getWatchSync = async (userId) => {
  const response = await api.get(`/watch-sync/user/${userId}`);
  return response.data;
};

// Update watch sync
export const updateWatchSync = async (syncId, data) => {
  const response = await api.put(`/watch-sync/${syncId}`, data);
  return response.data;
};
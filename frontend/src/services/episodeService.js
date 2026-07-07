import api from "./api";

// Get All Episodes
export const getEpisodes = async () => {
  const response = await api.get("/episodes/");
  return response.data;
};

// Get Episode By ID
export const getEpisodeById = async (id) => {
  const response = await api.get(`/episodes/${id}`);
  return response.data;
};

// Create Episode
export const createEpisode = async (episodeData) => {
  const response = await api.post("/episodes/", episodeData);
  return response.data;
};

// Update Episode
export const updateEpisode = async (id, episodeData) => {
  const response = await api.put(`/episodes/${id}`, episodeData);
  return response.data;
};

// Delete Episode
export const deleteEpisode = async (id) => {
  const response = await api.delete(`/episodes/${id}`);
  return response.data;
};
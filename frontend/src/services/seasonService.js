import api from "./api";

// Get All Seasons
export const getSeasons = async () => {
  const response = await api.get("/seasons/");
  return response.data;
};

// Get Season By ID
export const getSeasonById = async (id) => {
  const response = await api.get(`/seasons/${id}`);
  return response.data;
};

// Create Season
export const createSeason = async (seasonData) => {
  const response = await api.post("/seasons/", seasonData);
  return response.data;
};

// Update Season
export const updateSeason = async (id, seasonData) => {
  const response = await api.put(`/seasons/${id}`, seasonData);
  return response.data;
};

// Delete Season
export const deleteSeason = async (id) => {
  const response = await api.delete(`/seasons/${id}`);
  return response.data;
};
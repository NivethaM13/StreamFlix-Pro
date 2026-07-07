import api from "./api";

// Get All Genres
export const getGenres = async () => {
  const response = await api.get("/genres/");
  return response.data;
};

// Get Genre By ID
export const getGenreById = async (id) => {
  const response = await api.get(`/genres/${id}`);
  return response.data;
};

// Create Genre
export const createGenre = async (genreData) => {
  const response = await api.post("/genres/", genreData);
  return response.data;
};

// Update Genre
export const updateGenre = async (id, genreData) => {
  const response = await api.put(`/genres/${id}`, genreData);
  return response.data;
};

// Delete Genre
export const deleteGenre = async (id) => {
  const response = await api.delete(`/genres/${id}`);
  return response.data;
};
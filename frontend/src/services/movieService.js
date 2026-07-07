import api from "./api";

// Get Movie By ID
export const getMovieById = async (id) => {
  const response = await api.get(`/contents/${id}`);
  return response.data;
};

// Get All Movies
export const getMovies = async () => {
  const response = await api.get("/contents/");
  return response.data;
};


// Search Movies
export const searchMovies = async (search) => {
  const response = await api.get(`/contents/search/${search}`);
  return response.data;
};


// Get Movies By Genre
export const getMoviesByGenre = async (genreId) => {
  const response = await api.get(`/contents/genre/${genreId}`);
  return response.data;
};


// Get Movies By Language
export const getMoviesByLanguage = async (language) => {
  const response = await api.get(`/contents/language/${language}`);
  return response.data;
};


// Get Movies By Release Year
export const getMoviesByYear = async (year) => {
  const response = await api.get(`/contents/year/${year}`);
  return response.data;
};


// Recently Added Movies
export const getRecentlyAddedMovies = async () => {
  const response = await api.get("/contents/recent");
  return response.data;
};


// Trending Movies
export const getTrendingMovies = async () => {
  const response = await api.get("/contents/trending");
  return response.data;
};
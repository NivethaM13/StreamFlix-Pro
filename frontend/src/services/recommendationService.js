import api from "./api";

// Trending Movies
export const getTrendingMovies = async () => {
  const response = await api.get("/recommendations/trending");
  return response.data;
};

// Popular Movies
export const getPopularMovies = async () => {
  const response = await api.get("/recommendations/popular");
  return response.data;
};

// Recommended Movies
export const getRecommendedMovies = async (userId) => {
  const response = await api.get(
    `/recommendations/recommended/${userId}`
  );
  return response.data;
};
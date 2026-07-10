import api from "./api";

// Get All Recommendations
export const getRecommendations = async () => {
  const response = await api.get("/ai-recommendations/");
  return response.data;
};

// Get Recommendation By ID
export const getRecommendationById = async (id) => {
  const response = await api.get(`/ai-recommendations/${id}`);
  return response.data;
};
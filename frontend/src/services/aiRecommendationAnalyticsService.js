import api from "./api";

export const getAIAnalytics = async () => {
  const response = await api.get("/ai-recommendation-analytics/");
  return response.data;
};

export const createAIAnalytics = async (data) => {
  const response = await api.post(
    "/ai-recommendation-analytics/",
    data
  );
  return response.data;
};

export const updateAIAnalytics = async (id, data) => {
  const response = await api.put(
    `/ai-recommendation-analytics/${id}`,
    data
  );
  return response.data;
};

export const deleteAIAnalytics = async (id) => {
  const response = await api.delete(
    `/ai-recommendation-analytics/${id}`
  );
  return response.data;
};
import api from "./api";

// Get All Analytics
export const getContentAnalytics = async () => {
  const response = await api.get("/content-analytics/");
  return response.data;
};

// Get Analytics By ID
export const getContentAnalyticsById = async (id) => {
  const response = await api.get(`/content-analytics/${id}`);
  return response.data;
};

// Create Analytics
export const createContentAnalytics = async (data) => {
  const response = await api.post("/content-analytics/", data);
  return response.data;
};

// Update Analytics
export const updateContentAnalytics = async (id, data) => {
  const response = await api.put(`/content-analytics/${id}`, data);
  return response.data;
};

// Delete Analytics
export const deleteContentAnalytics = async (id) => {
  const response = await api.delete(`/content-analytics/${id}`);
  return response.data;
};
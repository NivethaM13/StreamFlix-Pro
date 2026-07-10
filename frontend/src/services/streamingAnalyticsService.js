import api from "./api";

// Get All Streaming Analytics
export const getStreamingAnalytics = async () => {
  const response = await api.get("/streaming-analytics/");
  return response.data;
};

// Get Streaming Analytics By ID
export const getStreamingAnalyticsById = async (id) => {
  const response = await api.get(`/streaming-analytics/${id}`);
  return response.data;
};
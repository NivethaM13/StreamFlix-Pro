import api from "./api";

export const getAnalytics = async () => {
  const response = await api.get("/live-streaming-analytics/");
  return response.data;
};

export const createAnalytics = async (data) => {
  const response = await api.post(
    "/live-streaming-analytics/",
    data
  );
  return response.data;
};

export const updateAnalytics = async (id, data) => {
  const response = await api.put(
    `/live-streaming-analytics/${id}`,
    data
  );
  return response.data;
};

export const deleteAnalytics = async (id) => {
  const response = await api.delete(
    `/live-streaming-analytics/${id}`
  );
  return response.data;
};
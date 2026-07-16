import api from "./api";

export const getRevenueAnalytics = async () => {
  const response = await api.get("/revenue-analytics/");
  return response.data;
};

export const createRevenueAnalytics = async (data) => {
  const response = await api.post(
    "/revenue-analytics/",
    data
  );
  return response.data;
};

export const updateRevenueAnalytics = async (id, data) => {
  const response = await api.put(
    `/revenue-analytics/${id}`,
    data
  );
  return response.data;
};

export const deleteRevenueAnalytics = async (id) => {
  const response = await api.delete(
    `/revenue-analytics/${id}`
  );
  return response.data;
};
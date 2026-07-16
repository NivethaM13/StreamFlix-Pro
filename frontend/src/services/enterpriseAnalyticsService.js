import api from "./api";

export const getEnterpriseAnalytics = async () => {
  const response = await api.get("/enterprise-analytics/");
  return response.data;
};

export const createEnterpriseAnalytics = async (data) => {
  const response = await api.post("/enterprise-analytics/", data);
  return response.data;
};

export const updateEnterpriseAnalytics = async (id, data) => {
  const response = await api.put(`/enterprise-analytics/${id}`, data);
  return response.data;
};

export const deleteEnterpriseAnalytics = async (id) => {
  const response = await api.delete(`/enterprise-analytics/${id}`);
  return response.data;
};
import api from "./api";

export const getPersonalizedHome = async (userId) => {
  const response = await api.get(`/personalized-home/${userId}`);
  return response.data;
};
import api from "./api";

export const getUserAchievements = async (userId) => {
  const response = await api.get(`/achievements/user/${userId}`);
  return response.data;
};

export const earnAchievement = async (id) => {
  const response = await api.put(`/achievements/earn/${id}`);
  return response.data;
};
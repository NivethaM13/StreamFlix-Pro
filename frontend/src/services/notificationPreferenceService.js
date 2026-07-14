import api from "./api";

export const getNotificationPreference = async (userId) => {
  const response = await api.get(`/notification-preferences/${userId}`);
  return response.data;
};

export const createNotificationPreference = async (data) => {
  const response = await api.post("/notification-preferences/", data);
  return response.data;
};

export const updateNotificationPreference = async (userId, data) => {
  const response = await api.put(
    `/notification-preferences/${userId}`,
    data
  );
  return response.data;
};
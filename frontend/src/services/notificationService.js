import api from "./api";

// Get Notifications
export const getNotifications = async (userId) => {
  const response = await api.get(`/notifications/${userId}`);
  return response.data;
};

// Create Notification
export const createNotification = async (data) => {
  const response = await api.post("/notifications/", data);
  return response.data;
};

// Mark as Read
export const markAsRead = async (notificationId) => {
  const response = await api.put(
    `/notifications/read/${notificationId}`
  );
  return response.data;
};

// Get Unread Count
export const getUnreadCount = async (userId) => {
  const response = await api.get(
    `/notifications/unread/${userId}`
  );
  return response.data;
};
import api from "./api";

// Get devices of a user
export const getUserDevices = async (userId) => {
  const response = await api.get(`/devices/user/${userId}`);
  return response.data;
};

// Remove device
export const removeDevice = async (deviceId) => {
  const response = await api.delete(`/devices/${deviceId}`);
  return response.data;
};

// Update device (trusted/active)
export const updateDevice = async (deviceId, data) => {
  const response = await api.put(`/devices/${deviceId}`, data);
  return response.data;
};
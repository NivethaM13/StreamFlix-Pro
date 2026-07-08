import api from "./api";

// Get All Live Streams
export const getLiveStreams = async () => {
  const response = await api.get("/live-streams/");
  return response.data;
};

// Get Live Stream By ID
export const getLiveStreamById = async (id) => {
  const response = await api.get(`/live-streams/${id}`);
  return response.data;
};

// Create Live Stream
export const createLiveStream = async (data) => {
  const response = await api.post("/live-streams/", data);
  return response.data;
};

// Update Live Stream
export const updateLiveStream = async (id, data) => {
  const response = await api.put(`/live-streams/${id}`, data);
  return response.data;
};

// Delete Live Stream
export const deleteLiveStream = async (id) => {
  const response = await api.delete(`/live-streams/${id}`);
  return response.data;
};
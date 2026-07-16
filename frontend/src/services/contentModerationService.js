import api from "./api";

export const getModerationRecords = async () => {
  const response = await api.get("/content-moderation/");
  return response.data;
};

export const createModerationRecord = async (data) => {
  const response = await api.post("/content-moderation/", data);
  return response.data;
};

export const approveContent = async (id) => {
  const response = await api.put(`/content-moderation/approve/${id}`);
  return response.data;
};

export const rejectContent = async (id) => {
  const response = await api.put(`/content-moderation/reject/${id}`);
  return response.data;
};

export const hideContent = async (id) => {
  const response = await api.put(`/content-moderation/hide/${id}`);
  return response.data;
};

export const unhideContent = async (id) => {
  const response = await api.put(`/content-moderation/unhide/${id}`);
  return response.data;
};

export const flagContent = async (id) => {
  const response = await api.put(`/content-moderation/flag/${id}`);
  return response.data;
};

export const deleteModeration = async (id) => {
  const response = await api.delete(`/content-moderation/${id}`);
  return response.data;
};
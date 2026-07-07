import api from "./api";

// Get All Content
export const getContents = async () => {
  const response = await api.get("/contents/");
  return response.data;
};

// Get Content By ID
export const getContentById = async (id) => {
  const response = await api.get(`/contents/${id}`);
  return response.data;
};

// Create Content
export const createContent = async (contentData) => {
  const response = await api.post("/contents/", contentData);
  return response.data;
};

// Update Content
export const updateContent = async (id, contentData) => {
  const response = await api.put(`/contents/${id}`, contentData);
  return response.data;
};

// Delete Content
export const deleteContent = async (id) => {
  const response = await api.delete(`/contents/${id}`);
  return response.data;
};
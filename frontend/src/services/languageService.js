import api from "./api";

// Get All Languages
export const getLanguages = async () => {
  const response = await api.get("/languages/");
  return response.data;
};

// Get Language By ID
export const getLanguageById = async (id) => {
  const response = await api.get(`/languages/${id}`);
  return response.data;
};

// Create Language
export const createLanguage = async (data) => {
  const response = await api.post("/languages/", data);
  return response.data;
};

// Update Language
export const updateLanguage = async (id, data) => {
  const response = await api.put(`/languages/${id}`, data);
  return response.data;
};

// Delete Language
export const deleteLanguage = async (id) => {
  const response = await api.delete(`/languages/${id}`);
  return response.data;
};
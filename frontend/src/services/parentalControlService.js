import api from "./api";

// Get All
export const getParentalControls = async () => {
  const response = await api.get("/parental-controls/");
  return response.data;
};

// Get By ID
export const getParentalControlById = async (id) => {
  const response = await api.get(`/parental-controls/${id}`);
  return response.data;
};

// Create
export const createParentalControl = async (data) => {
  const response = await api.post("/parental-controls/", data);
  return response.data;
};

// Update
export const updateParentalControl = async (id, data) => {
  const response = await api.put(`/parental-controls/${id}`, data);
  return response.data;
};

// Delete
export const deleteParentalControl = async (id) => {
  const response = await api.delete(`/parental-controls/${id}`);
  return response.data;
};
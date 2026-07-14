import api from "./api";

export const getAdvertisements = async () => {
  const response = await api.get("/advertisements/");
  return response.data;
};

export const createAdvertisement = async (data) => {
  const response = await api.post("/advertisements/", data);
  return response.data;
};

export const updateAdvertisement = async (id, data) => {
  const response = await api.put(`/advertisements/${id}`, data);
  return response.data;
};

export const deleteAdvertisement = async (id) => {
  const response = await api.delete(`/advertisements/${id}`);
  return response.data;
};
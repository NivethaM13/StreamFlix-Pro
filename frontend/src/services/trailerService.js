import api from "./api";

export const getTrailers = async () => {
  const response = await api.get("/trailers/");
  return response.data;
};

export const createTrailer = async (data) => {
  const response = await api.post("/trailers/", data);
  return response.data;
};

export const updateTrailer = async (id, data) => {
  const response = await api.put(`/trailers/${id}`, data);
  return response.data;
};

export const deleteTrailer = async (id) => {
  const response = await api.delete(`/trailers/${id}`);
  return response.data;
};

export const incrementTrailerViews = async (id) => {
  const response = await api.put(`/trailers/view/${id}`);
  return response.data;
};
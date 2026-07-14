import api from "./api";

export const createShare = async (data) => {
  const response = await api.post("/social-share/", data);
  return response.data;
};

export const getShares = async () => {
  const response = await api.get("/social-share/");
  return response.data;
};

export const deleteShare = async (id) => {
  const response = await api.delete(`/social-share/${id}`);
  return response.data;
};
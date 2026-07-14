import api from "./api";

export const getWatchParties = async () => {
  const response = await api.get("/watch-party/");
  return response.data;
};

export const createWatchParty = async (data) => {
  const response = await api.post("/watch-party/", data);
  return response.data;
};

export const joinWatchParty = async (partyCode) => {
  const response = await api.get(`/watch-party/join/${partyCode}`);
  return response.data;
};

export const deleteWatchParty = async (id) => {
  const response = await api.delete(`/watch-party/${id}`);
  return response.data;
};
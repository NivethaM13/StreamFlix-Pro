import api from "./api";

export const searchContent = async (keyword) => {
  const response = await api.get(`/search?keyword=${keyword}`);
  return response.data;
};

export const autoComplete = async (keyword) => {
  const response = await api.get(
    `/search/autocomplete?keyword=${keyword}`
  );
  return response.data;
};

export const getSearchHistory = async (userId) => {
  const response = await api.get(`/search/history/${userId}`);
  return response.data;
};

export const getPopularSearches = async () => {
  const response = await api.get("/search/popular");
  return response.data;
};

export const saveSearchHistory = async (data) => {
  const response = await api.post("/search/history", data);
  return response.data;
};
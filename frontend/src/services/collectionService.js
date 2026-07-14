import api from "./api";

// Collections
export const getUserCollections = async (userId) => {
  const response = await api.get(`/collections/user/${userId}`);
  return response.data;
};

export const createCollection = async (data) => {
  const response = await api.post("/collections/", data);
  return response.data;
};

export const deleteCollection = async (id) => {
  const response = await api.delete(`/collections/${id}`);
  return response.data;
};

// Collection Items
export const getCollectionItems = async (collectionId) => {
  const response = await api.get(`/collection-items/${collectionId}`);
  return response.data;
};

export const addMovieToCollection = async (data) => {
  const response = await api.post("/collection-items/", data);
  return response.data;
};

export const removeMovieFromCollection = async (id) => {
  const response = await api.delete(`/collection-items/${id}`);
  return response.data;
};
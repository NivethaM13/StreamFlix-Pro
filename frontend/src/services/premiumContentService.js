import api from "./api";

export const getPremiumContents = async () => {
  const response = await api.get("/premium-content/");
  return response.data;
};

export const validateMembership = async (userId) => {
  const response = await api.get(
    `/premium-content/validate/${userId}`
  );
  return response.data;
};

export const getContentAccess = async (
  userId,
  contentId
) => {
  const response = await api.get(
    `/premium-content/access/${userId}/${contentId}`
  );
  return response.data;
};
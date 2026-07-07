import api from "./api";

// Get All Users
export const getUsers = async () => {
  const response = await api.get("/auth/users");
  return response.data;
};
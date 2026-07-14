import api from "./api";

export const getSchedules = async () => {
  const response = await api.get("/content-scheduler/");
  return response.data;
};

export const createSchedule = async (data) => {
  const response = await api.post("/content-scheduler/", data);
  return response.data;
};

export const updateSchedule = async (id, data) => {
  const response = await api.put(`/content-scheduler/${id}`, data);
  return response.data;
};

export const deleteSchedule = async (id) => {
  const response = await api.delete(`/content-scheduler/${id}`);
  return response.data;
};
import api from "./api";

// Get All Audit Logs
export const getAuditLogs = async () => {
  const response = await api.get("/audit-logs/");
  return response.data;
};

// Get Audit Log By ID
export const getAuditLogById = async (id) => {
  const response = await api.get(`/audit-logs/${id}`);
  return response.data;
};
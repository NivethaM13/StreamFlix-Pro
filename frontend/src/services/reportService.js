import api from "./api";

export const getReports = async () => {
  const response = await api.get("/reports/");
  return response.data;
};

export const exportPDF = () => {
  window.open("http://127.0.0.1:8000/reports/export/pdf", "_blank");
};

export const exportCSV = () => {
  window.open("http://127.0.0.1:8000/reports/export/csv", "_blank");
};
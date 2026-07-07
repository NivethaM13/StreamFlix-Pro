import api from "./api";

// Get All Payments
export const getPayments = async () => {
  const response = await api.get("/subscription-payments/");
  return response.data;
};
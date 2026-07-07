import api from "./api";

// Subscribe to a Plan
export const subscribePlan = async (paymentData) => {
  const response = await api.post("/subscription-payments/", paymentData);
  return response.data;
};

// Get My Payments
export const getMyPayments = async () => {
  const response = await api.get("/subscription-payments/my");
  return response.data;
};

// Get All Payments (Admin)
export const getAllPayments = async () => {
  const response = await api.get("/subscription-payments/");
  return response.data;
};

// Get Payment By ID
export const getPaymentById = async (id) => {
  const response = await api.get(`/subscription-payments/${id}`);
  return response.data;
};
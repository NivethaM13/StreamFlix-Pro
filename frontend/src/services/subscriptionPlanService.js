import api from "./api";

// Get All Plans
export const getSubscriptionPlans = async () => {
  const response = await api.get("/subscription-plans/");
  return response.data;
};

// Get Plan By ID
export const getSubscriptionPlanById = async (id) => {
  const response = await api.get(`/subscription-plans/${id}`);
  return response.data;
};

// Create Plan
export const createSubscriptionPlan = async (planData) => {
  const response = await api.post("/subscription-plans/", planData);
  return response.data;
};

// Update Plan
export const updateSubscriptionPlan = async (id, planData) => {
  const response = await api.put(`/subscription-plans/${id}`, planData);
  return response.data;
};

// Delete Plan
export const deleteSubscriptionPlan = async (id) => {
  const response = await api.delete(`/subscription-plans/${id}`);
  return response.data;
};
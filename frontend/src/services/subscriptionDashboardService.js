import api from "./api";

// Get Active Subscription
export const getActiveSubscription = async (userId) => {
  const response = await api.get(
    `/subscription-dashboard/active/${userId}`
  );
  return response.data;
};

// Get Subscription History
export const getSubscriptionHistory = async (userId) => {
  const response = await api.get(
    `/subscription-dashboard/history/${userId}`
  );
  return response.data;
};

// Cancel Subscription
export const cancelSubscription = async (paymentId) => {
  const response = await api.put(
    `/subscription-dashboard/cancel/${paymentId}`
  );
  return response.data;
};

// Update Auto Renewal
export const updateAutoRenew = async (
  paymentId,
  autoRenew
) => {
  const response = await api.put(
    `/subscription-dashboard/auto-renew/${paymentId}?auto_renew=${autoRenew}`
  );
  return response.data;
};
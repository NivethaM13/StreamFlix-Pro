import api from "./api";

// Get All Coupons
export const getCoupons = async () => {
  const response = await api.get("/coupons/");
  return response.data;
};

// Get Coupon By ID
export const getCouponById = async (id) => {
  const response = await api.get(`/coupons/${id}`);
  return response.data;
};

// Create Coupon
export const createCoupon = async (data) => {
  const response = await api.post("/coupons/", data);
  return response.data;
};

// Update Coupon
export const updateCoupon = async (id, data) => {
  const response = await api.put(`/coupons/${id}`, data);
  return response.data;
};

// Delete Coupon
export const deleteCoupon = async (id) => {
  const response = await api.delete(`/coupons/${id}`);
  return response.data;
};
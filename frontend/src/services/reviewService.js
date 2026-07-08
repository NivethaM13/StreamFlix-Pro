import api from "./api";

// Add Review
export const addReview = async (data) => {
  const response = await api.post("/reviews/", data);
  return response.data;
};

// Get Reviews for One Movie
export const getReviews = async (contentId) => {
  const response = await api.get(`/reviews/${contentId}`);
  return response.data;
};

// Get All Reviews (Manager/Admin)
export const getAllReviews = async () => {
  const response = await api.get("/reviews/");
  return response.data;
};

// Update Review
export const updateReview = async (reviewId, data) => {
  const response = await api.put(`/reviews/${reviewId}`, data);
  return response.data;
};

// Delete Review
export const deleteReview = async (reviewId) => {
  const response = await api.delete(`/reviews/${reviewId}`);
  return response.data;
};

// Average Rating
export const getAverageRating = async (contentId) => {
  const response = await api.get(`/reviews/average/${contentId}`);
  return response.data;
};
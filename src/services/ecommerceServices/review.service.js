import axios from "../../utils/axiosConfig.js";

export const addNewReview = async (userId, productId, rating, comment) => {
  try {
    const response = await axios.post(`/review/add`, {
      userId,
      productId,
      rating,
      comment,
    });
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Add New Review");
  }
};

export const getReviewsByProductId = async (productId) => {
  try {
    const response = await axios.get(`/review/product/${productId}`);
    return response;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw (
      error.response?.data || new Error("Failed to Get Review By Product ID")
    );
  }
};

export const getReviewsSummary = async (productId) => {
  try {
    const response = await axios.get(`/review/summary/${productId}`);
    return response;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Get Reviews Summary");
  }
};

export const deleteReview = async (reviewId) => {
  try {
    const response = await axios.delete(`/review/delete/${reviewId}`);
    return response.data;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Delete Review");
  }
};
export const getAllReviews = async () => {
  try {
    const response = await axios.get(`/review/all`);
    return response.data;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Get All Reviews");
  }
};

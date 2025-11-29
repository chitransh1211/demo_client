import React, { createContext, useContext, useState } from "react";
import {
  addNewReview,
  getReviewsByProductId,
  getReviewsSummary,
  deleteReview,
  getAllReviews,
} from "../services/reviewService"; // adjust path as needed

const ReviewContext = createContext();

export const useReview = () => useContext(ReviewContext);

export const ReviewProvider = ({ children }) => {
  const [reviews, setReviews] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchReviews = async (productId) => {
    try {
      setLoading(true);
      const response = await getReviewsByProductId(productId);
      setReviews(response.data);
    } catch (err) {
      setError(err.message || "Failed to fetch reviews.");
    } finally {
      setLoading(false);
    }
  };

  const fetchReviewSummary = async (productId) => {
    try {
      const response = await getReviewsSummary(productId);
      setSummary(response.data);
    } catch (err) {
      setError(err.message || "Failed to fetch summary.");
    }
  };

  const submitReview = async (userId, productId, rating, comment) => {
    try {
      const newReview = await addNewReview(userId, productId, rating, comment);
      setReviews((prev) => [newReview, ...prev]);
      return newReview;
    } catch (err) {
      setError(err.message || "Failed to submit review.");
      throw err;
    }
  };

  const removeReview = async (reviewId) => {
    try {
      await deleteReview(reviewId);
      setReviews((prev) => prev.filter((r) => r._id !== reviewId));
    } catch (err) {
      setError(err.message || "Failed to delete review.");
    }
  };

  const fetchAllReviews = async () => {
    try {
      setLoading(true);
      const response = await getAllReviews();
      setReviews(response);
    } catch (err) {
      setError(err.message || "Failed to get all reviews.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ReviewContext.Provider
      value={{
        reviews,
        summary,
        loading,
        error,
        fetchReviews,
        fetchReviewSummary,
        submitReview,
        removeReview,
        fetchAllReviews,
      }}
    >
      {children}
    </ReviewContext.Provider>
  );
};

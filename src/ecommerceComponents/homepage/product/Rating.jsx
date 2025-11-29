import React, { useEffect, useState } from "react";
import axios from "../../../utils/axiosConfig.js"

const Rating = ({ productId }) => {
  const [ratingData, setRatingData] = useState({
    averageRating: 0,
    totalReviews: 0,
  });

  useEffect(() => {
    if (!productId) return;

    const fetchRatingSummary = async () => {
      try {
        console.log("Does it does it?")
        const { data } = await axios.get(
          `/review/summary/${productId}`
        );
        console.log("data")
        if (data?.success) {
          setRatingData({
            averageRating: data.data.averageRating || 0,
            totalReviews: data.data.totalReviews || 0,
          });
        }
      } catch (error) {
        console.error("Error fetching rating summary:", error);
      }
    };

    fetchRatingSummary();
  }, [productId]);

  const { averageRating, totalReviews } = ratingData;

  // Determine how many stars should be filled
  const filledStars = Math.round(averageRating);
  const totalStars = 5;

  return (
    <div className="flex flex-wrap items-center gap-1">
      {[...Array(totalStars)].map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${
            i < filledStars ? "text-yellow-400" : "text-gray-300"
          }`}
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 22 20"
        >
          <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
        </svg>
      ))}

      <p className="ms-2 text-sm font-medium text-gray-700">
        {averageRating.toFixed(2)} out of 5
      </p>
      <p className="ms-2 text-sm text-gray-500">
        ({totalReviews} {totalReviews === 1 ? "review" : "reviews"})
      </p>
    </div>
  );
};

export default Rating;

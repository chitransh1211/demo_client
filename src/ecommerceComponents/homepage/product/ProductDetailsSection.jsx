import React, { useState, useEffect, useContext } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { FaStar } from "react-icons/fa";
import Slider from "react-slick";
import axios from "../../../utils/axiosConfig.js";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { AuthContext } from "../../../context/AuthContext";

function ProductDetailsSection({ product }) {
  const [openAccordion, setOpenAccordion] = useState(null);
  const {user} = useContext(AuthContext)
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);

  // New states for writing a review
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const toggleAccordion = (label) => {
    setOpenAccordion(openAccordion === label ? null : label);
  };

  const sections = [
    { label: "Description", content: product?.description },
    { label: "Key Benefits", content: product?.benefits },
    { label: "Know Our Ingredients", content: product?.ingredients },
    { label: "How To Use", content: product?.howToUse },
    { label: "Manufacturing Details", content: product?.manufacturingDetails },
  ];

  const sliderSettings = {
    dots: true,
    arrows: true,
    infinite: true,
    speed: 400,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: true,
  };

  // 🧠 Fetch all reviews for the product
  useEffect(() => {
    const fetchReviews = async () => {
      if (!product?._id) return;

      try {
        setLoading(true);
        const { data } = await axios.get(`/review/product/${product._id}`);
        if (data?.success && Array.isArray(data?.data)) {
          setReviews(data.data);
        }
      } catch (err) {
        console.error("Error fetching product reviews:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [product?._id]);

  // 📝 Submit review
  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!rating || !comment.trim()) return alert("Please add a rating and comment.");

    try {
      setSubmitting(true);
      const { data } = await axios.post(`/review/add`, {
        productId: product._id,
        rating,
        comment,
        userId:user._id
      });

      if (data?.success) {
        setComment("");
        setRating(0);
        alert("Review added successfully!");
        // Re-fetch updated reviews
        const { data: refreshed } = await axios.get(`/review/product/${product._id}`);
        setReviews(refreshed?.data || []);
      }
    } catch (error) {
      console.error("Error submitting review:", error);
      alert("Error submitting review. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-4 md:p-8 mt-6 bg-[#fdfdfd] w-full max-w-8xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Accordion Section */}
        <div className="flex flex-col gap-4">
          {sections.map((section, idx) => {
            const isOpen = openAccordion === section.label;
            return (
              <div
                key={idx}
                className="border rounded-lg shadow-sm overflow-hidden bg-white"
              >
                <button
                  className="w-full flex justify-between items-center py-3 px-4 text-left font-medium text-gray-800 hover:bg-gray-50 transition"
                  onClick={() => toggleAccordion(section.label)}
                >
                  {section.label}
                  <span
                    className={`transform transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  >
                    <IoIosArrowDown />
                  </span>
                </button>
                <div
                  className={`transition-all duration-300 overflow-hidden ${
                    isOpen ? "max-h-[500px]" : "max-h-0"
                  }`}
                >
                  <div
                    className="px-4 py-3 text-sm text-gray-700 bg-gray-50"
                    dangerouslySetInnerHTML={{
                      __html: section.content || "<em>No details available</em>",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Reviews + Add Review Section */}
        <div className="bg-white rounded-lg shadow-sm p-4 md:p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-900">
            Customer Reviews
          </h3>

          {loading ? (
            <p className="text-gray-500 text-sm">Loading reviews...</p>
          ) : reviews.length === 0 ? (
            <p className="text-gray-500 text-sm">No reviews yet.</p>
          ) : (
            <Slider {...sliderSettings}>
              {reviews.map((review, idx) => (
                <div key={idx} className="px-2">
                  <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                    <div className="flex items-center gap-1 mb-2">
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <FaStar
                          key={starIdx}
                          className={`${
                            starIdx < review.rating
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-gray-700 mb-3">
                      {review.comment || "No comment provided"}
                    </p>
                    <div className="text-xs text-gray-500">
                      by{" "}
                      <span className="font-medium text-gray-700">
                        {review.userId?.name || "Anonymous"}
                      </span>{" "}
                      • {new Date(review.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          )}

          {/* Divider */}
          <hr className="my-6 border-gray-200" />

          {/* Write Review Section */}
          <form onSubmit={handleReviewSubmit} className="space-y-4">
            <h4 className="text-base font-semibold text-gray-900">
              Write a Review
            </h4>

            {/* Rating Stars */}
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <FaStar
                  key={i}
                  onClick={() => setRating(i + 1)}
                  onMouseEnter={() => setHoverRating(i + 1)}
                  onMouseLeave={() => setHoverRating(0)}
                  className={`cursor-pointer text-2xl transition-colors ${
                    (hoverRating || rating) > i
                      ? "text-yellow-400"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>

            {/* Comment Input */}
            <textarea
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-gray-700 focus:outline-none text-gray-800 placeholder-gray-400"
              placeholder="Share your experience with this product..."
            ></textarea>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-black text-white text-sm font-medium py-2.5 rounded-md hover:bg-gray-800 transition disabled:opacity-60"
            >
              {submitting ? "Submitting..." : "Submit Review"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailsSection;

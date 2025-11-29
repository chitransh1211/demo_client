import React, { useEffect, useState } from "react";
import {
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
  FaExpand,
} from "react-icons/fa";

export default function ProductModal({ product, onClose, onAddToCart }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showFullImage, setShowFullImage] = useState(false);
  const [pincode, setPincode] = useState("");
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState(null);

  const SHIPROCKET_TOKEN = import.meta.env.VITE_SHIPROCKET_TOKEN;

  useEffect(() => {
    if (!product?.images?.length) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % product.images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [product]);

  if (!product) return null;

  const isDisabled = !product?.isActive || product?.stock === 0;

  const updatedAt = new Date(product?.updatedAt);
  const isNew = (Date.now() - updatedAt.getTime()) / (1000 * 60 * 60 * 24) <= 7;
  const badges = [];
  if (isNew) badges.push({ text: "NEW ARRIVALS", dim: false });
  if (product?.isFeatured) badges.push({ text: "FEATURED", dim: false });
  if (!product?.isActive) badges.push({ text: "COMING SOON", dim: true });
  else if (product?.stock === 0)
    badges.push({ text: "OUT OF STOCK", dim: true });
  const handleCheckServiceability = async () => {
    if (!pincode || pincode.length !== 6) {
      setResult({ success: false, message: "Enter a valid 6-digit pincode." });
      return;
    }

    setChecking(true);
    setResult(null);

    try {
      const params = new URLSearchParams({
        pickup_postcode: "452010",
        delivery_postcode: pincode,
        cod: "1",
        weight: "2",
      });

      const response = await fetch(
        `https://apiv2.shiprocket.in/v1/external/courier/serviceability/?${params.toString()}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${SHIPROCKET_TOKEN}`,
          },
        }
      );

      const data = await response.json();
      console.log("Serviceability:", data);

      if (
        data.status === 200 &&
        data.data?.available_courier_companies?.length
      ) {
        setResult({
          success: true,
          message: "✅ Delivery is available to your pincode!",
        });
      } else {
        setResult({
          success: false,
          message: "❌ Sorry, service not available for this area.",
        });
      }
    } catch (error) {
      console.error("Error checking serviceability:", error);
      setResult({
        success: false,
        message: "Error while checking serviceability. Try again later.",
      });
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
      {/* Full image lightbox */}
      {showFullImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-[60]"
          onClick={() => setShowFullImage(false)}
        >
          <img
            src={product?.images?.[currentIndex]}
            alt={product?.name}
            className="max-w-[40%] max-h-[40%] object-contain"
          />
        </div>
      )}

      {/* Modal Box */}
      <div className="bg-white rounded-none w-[90%] max-w-5xl flex flex-col md:flex-row relative overflow-hidden max-h-[65vh]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-600 hover:text-black z-40"
        >
          <FaTimes size={18} />
        </button>

        {/* LEFT — Image Section */}
        <div className="relative md:w-1/2 w-full flex items-center justify-center bg-gray-50 overflow-hidden h-[400px] md:h-auto max-h-[60vh]">
          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1 z-30">
            {badges.map((b, i) => (
              <div
                key={i}
                className={`bg-[#C21807] text-white text-[10px] font-bold px-2 py-[2px] rounded-sm shadow-md ${
                  b.dim ? "opacity-70" : ""
                }`}
              >
                {b.text}
              </div>
            ))}
          </div>

          {/* Image Slideshow */}
          <div className="relative w-full h-full flex items-center justify-center">
            <img
              src={
                product?.images?.[currentIndex] ||
                "https://placehold.co/400x400"
              }
              alt={product?.name}
              className="w-full h-full object-contain transition-transform duration-300 hover:scale-105 cursor-pointer"
              onClick={() => setShowFullImage(true)}
            />

            {product?.images?.length > 1 && (
              <>
                <button
                  onClick={() =>
                    setCurrentIndex((prev) =>
                      prev === 0 ? product.images.length - 1 : prev - 1
                    )
                  }
                  className="absolute left-2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-80"
                >
                  <FaChevronLeft size={14} />
                </button>
                <button
                  onClick={() =>
                    setCurrentIndex(
                      (prev) => (prev + 1) % product.images.length
                    )
                  }
                  className="absolute right-2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-80"
                >
                  <FaChevronRight size={14} />
                </button>
              </>
            )}

            <button
              onClick={() => setShowFullImage(true)}
              className="absolute bottom-2 right-2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-80"
            >
              <FaExpand size={12} />
            </button>
          </div>
        </div>

        {/* RIGHT — Info Section */}
        <div className="md:w-1/2 w-full p-6 flex flex-col justify-between overflow-y-auto max-h-[85vh]">
          <div>
            <h2 className="text-2xl font-semibold mb-2">{product?.name}</h2>

            {/* Price Section */}
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[#043927] font-bold text-xl">
                ₹{(product?.finalPrice ?? product?.price ?? 0).toFixed(2)}
              </span>
              {product?.discount > 0 && (
                <>
                  <span className="line-through text-gray-400 text-sm">
                    ₹{product.price.toFixed(2)}
                  </span>
                  <span className="text-[#C21807] text-sm">
                    -{product.discount}%
                  </span>
                </>
              )}
            </div>

            {/* 🚚 Pincode Checker */}
            <div className="mb-5">
              <label className="block text-sm font-medium mb-1 text-gray-700">
                Check Delivery Availability
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Enter 6-digit pincode"
                  className="border border-gray-300 rounded-none px-3 py-2 text-sm w-full focus:outline-none focus:ring-1 focus:ring-black"
                />
                <button
                  onClick={handleCheckServiceability}
                  disabled={true}
                  className="bg-black text-white px-4 py-2 text-sm rounded-none hover:opacity-90 disabled:opacity-50"
                >
                  {checking ? "Checking..." : "Check"}
                </button>
              </div>

              {result && (
                <p
                  className={`text-sm mt-2 ${
                    result.success ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {result.message}
                </p>
              )}
            </div>

            {/* Description */}
            <div
              className="text-gray-700 text-sm leading-relaxed prose prose-sm max-w-none"
              dangerouslySetInnerHTML={{
                __html: product?.description,
              }}
            />
          </div>

          {/* Add to Cart Button */}
          <div className="mt-6">
            <button
              disabled={isDisabled}
              onClick={onAddToCart}
              className={`w-full py-3 text-sm font-medium rounded-none transition-all ${
                isDisabled
                  ? "bg-gray-400 text-white cursor-not-allowed"
                  : "bg-black text-white hover:opacity-90"
              }`}
            >
              {isDisabled ? "Unavailable" : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

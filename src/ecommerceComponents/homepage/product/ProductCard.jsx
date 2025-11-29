import React, { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext";
import { useCart } from "../../../context/CartContext";
import ImageSkeleton from "../../ImageSkeleton";
import CartLoader from "../../CartLoader";
import { FaPlus } from "react-icons/fa";
import { EyeOutlined } from "@ant-design/icons";
import ProductModal from "./ProductModal";
import LazyImage from "../../LazyImage";

function ProductImage({ images = [], alt, onEyeClick, preview }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  console.log(preview);

  useEffect(() => {
    let interval;
    if (isHovered && images.length > 1) {
      interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }, 700);
    }
    return () => clearInterval(interval);
  }, [isHovered, images]);

  return (
    <div
      className="cursor-pointer aspect-square w-full overflow-hidden relative rounded-none group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setCurrentIndex(0);
      }}
    >
      {images.map((src, idx) => (
        <LazyImage
          key={idx}
          src={src || "https://placehold.net/400x400.png"}
          alt={alt}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
            idx === currentIndex
              ? "opacity-100 scale-100"
              : "opacity-0 scale-105"
          } rounded-none`}
        />
      ))}

      {/* 👁️ Hover Bar with Eye Icon */}
      {preview && (
        <div
          className="absolute bottom-0 left-0 w-full bg-black bg-opacity-50 py-2 flex justify-center items-center
        translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEyeClick();
            }}
            className="text-white text-lg hover:text-gray-300 transition"
          >
            <EyeOutlined />
          </button>
        </div>
      )}
    </div>
  );
}

function ProductCard({
  prod,
  setShowAuthModal,
  selectedIds = new Set(),
  type = "",
  toggleSelect,
  user,
  preview = true,
}) {
  const { createOrUpdateCart, setShowCartSidebar, loading } = useCart();
  const { user: authUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  const isDisabled = !prod?.isActive || prod?.stock === 0;

  const handleAddToCart = async (actionType) => {
    if (!authUser?._id) {
      setShowAuthModal(true);
      return;
    }
    try {
      const response = await createOrUpdateCart(authUser._id, [
        { productId: prod?._id, quantity: 1 },
      ]);
      if (response && response.success) {
        if (actionType === "buyNow") {
          navigate("/checkout");
        } else if (actionType === "addToCart") {
          setShowCartSidebar(true);
        }
      }
    } catch (err) {
      console.error("Failed to update cart", err);
    }
  };

  function truncateWords(text, limit) {
    if (!text) return "";
    const words = text.split(/\s+/);
    if (words.length <= limit) return text;
    return words.slice(0, limit).join(" ") + "...";
  }

  function stripHtml(html) {
    const div = document.createElement("div");
    div.innerHTML = html;
    return div.textContent || div.innerText || "";
  }

  const plainDescription = stripHtml(prod?.description);
  const shortDescription = truncateWords(plainDescription, 6);

  if (!prod) return <ImageSkeleton />;
  if (loading) return <CartLoader title="Adding Product to Your Cart" />;

  const handleCardClick = () => {
    if (prod?.stock > 0 && prod?.isActive) {
      navigate(`/product/${prod?._id}`);
    }
  };

  return (
    <>
      <div
        key={prod?._id}
        onClick={handleCardClick}
        className={`ml-4 relative rounded-none cursor-pointer group transition-transform duration-300 ease-in-out hover:scale-[1.02]`}
      >
        {/* 🏷️ Unified Badge Stack */}
        <div className="absolute top-2 left-2 flex flex-col gap-1 z-20">
          {(() => {
            const badges = [];
            const updatedAt = new Date(prod?.updatedAt);
            const isNew =
              (Date.now() - updatedAt.getTime()) / (1000 * 60 * 60 * 24) <= 7;
            if (isNew) badges.push({ text: "NEW ARRIVALS", dim: false });
            if (prod?.isFeatured) badges.push({ text: "FEATURED", dim: false });
            if (!prod?.isActive)
              badges.push({ text: "COMING SOON", dim: true });
            else if (prod?.stock === 0)
              badges.push({ text: "OUT OF STOCK", dim: true });

            return badges.map((b, i) => (
              <div
                key={i}
                className={`bg-[#C21807] text-white text-[10px] font-bold px-2 py-[2px] rounded-sm shadow-md ${
                  b.dim ? "opacity-70" : ""
                }`}
              >
                {b.text}
              </div>
            ));
          })()}
        </div>

        {/* ➕ Suggested Combo Button */}
        {type === "suggested" && (
          <button
            className={`absolute top-2 right-2 z-20 bg-white border border-[#C21807] text-[#C21807] p-2 rounded-none shadow-sm ${
              isDisabled
                ? "opacity-50 cursor-not-allowed"
                : "hover:bg-[#C21807] hover:text-white"
            }`}
            onClick={(e) => {
              e.stopPropagation();
              if (!user) {
                setShowAuthModal(true);
                return;
              }
              toggleSelect(prod._id, !selectedIds.has(prod._id));
            }}
            disabled={isDisabled}
            aria-label={
              selectedIds.has(prod._id) ? "Remove from Combo" : "Add to Combo"
            }
          >
            <FaPlus size={16} />
          </button>
        )}

        <div className="relative flex flex-col bg-transparent p-3 rounded-none">
          <ProductImage
            images={prod?.images}
            alt={prod?.name}
            onEyeClick={() => setShowModal(true)}
            preview={preview}
          />

          <div className="mt-3 flex flex-col flex-grow">
            <h3 className="font-semibold text-sm truncate">{prod?.name}</h3>
            <p className="text-gray-600 mb-1 text-sm">{shortDescription}</p>
            <div className="flex items-center gap-1 text-sm font-semibold">
              <span className="text-[#043927] text-sm">
                ₹{(prod?.finalPrice ?? prod?.price ?? 0).toFixed(2)}
              </span>
              {prod?.discount > 0 && (
                <>
                  <span className="line-through text-gray-400 text-sm mr-1">
                    ₹{prod.price.toFixed(2)}
                  </span>
                  <span className="text-[#C21807] text-sm">
                    -{prod.discount}%
                  </span>
                </>
              )}
            </div>
          </div>

          {type !== "suggested" && (
            <div className="flex justify-center gap-14 mt-4">
              <button
                disabled={isDisabled}
                onClick={(e) => {
                  e.stopPropagation();
                  handleAddToCart("buyNow");
                }}
                className="px-4 sm:px-6 py-2 font-medium bg-[#000000] text-white hover:opacity-90 transition-colors duration-300 ease-in-out active:scale-95 w-full rounded-none text-[12px]"
              >
                Buy Now
              </button>

              <button
                disabled={isDisabled}
                onClick={(e) => {
                  e.stopPropagation();
                  handleAddToCart("addToCart");
                }}
                className="px-4 sm:px-6 py-2 font-medium border bg-[#000000] text-white hover:opacity-90 transition-colors duration-300 ease-in-out active:scale-95 w-full rounded-none text-[12px]"
              >
                Add to Cart
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 🪟 Modal */}
      {showModal && (
        <ProductModal
          product={prod}
          onClose={() => setShowModal(false)}
          onAddToCart={() => handleAddToCart("addToCart")}
        />
      )}
    </>
  );
}

export default ProductCard;

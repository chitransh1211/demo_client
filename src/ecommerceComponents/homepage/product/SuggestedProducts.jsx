
import React, { useState, useRef, useEffect, useContext } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ProductCard from "./ProductCard";
import { useCart } from "../../../context/CartContext";
import { AuthContext } from "../../../context/AuthContext";
import { MdArrowBackIos, MdArrowForwardIos } from "react-icons/md";

const SuggestedProducts = ({
  suggestedProducts,
  product,
  setShowAuthModal,
  createOrUpdateCart,
}) => {
  const { cart } = useCart();
  const { user } = useContext(AuthContext);
  const products = suggestedProducts || [];

  const [modalOpen, setModalOpen] = useState(false);
  const [currentImages, setCurrentImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const sliderRef = useRef(null);
  const [selectedIds, setSelectedIds] = useState(new Set());

  const normalizeId = (id) => String(id);

  // Sync selectedIds from cart
  useEffect(() => {
    if (!cart?.items) return;
    const matched = new Set();
    cart.items.forEach((item) => {
      const itemId = normalizeId(item?.productId?._id || item.productId);
      const matchedProduct = products.find(
        (p) => normalizeId(p._id) === itemId
      );
      if (matchedProduct && item.isCombo) {
        matched.add(matchedProduct._id);
      }
    });
    setSelectedIds(matched);
  }, [cart, products]);

  // Slideshow controls
  const openSlideshow = (images) => {
    setCurrentImages(images?.length ? images : []);
    setCurrentIndex(0);
    setModalOpen(true);
  };
  const closeSlideshow = () => {
    setModalOpen(false);
    setCurrentImages([]);
  };
  const prev = () =>
    setCurrentIndex((i) => (i === 0 ? currentImages.length - 1 : i - 1));
  const next = () =>
    setCurrentIndex((i) => (i === currentImages.length - 1 ? 0 : i + 1));

  const NextArrow = ({ onClick }) => (
    <button
      onClick={onClick}
      className="text-gray-700 hover:text-gray-900"
      aria-label="Next"
    >
      <MdArrowForwardIos size={20} />
    </button>
  );

  const PrevArrow = ({ onClick }) => (
    <button
      onClick={onClick}
      className="text-gray-700 hover:text-gray-900"
      aria-label="Previous"
    >
      <MdArrowBackIos size={20} />
    </button>
  );

  const settings = {
    infinite: false,
    speed: 700,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  // Always include main product in combo payload
  const toggleSelect = (productId, checked) => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    if (!product) {
      console.warn("No main product passed to SuggestedProducts");
      return;
    }
    const payload = checked
      ? [
          { productId, quantity: 1, isCombo: true },
          { productId: product._id, quantity: 1, isCombo: true },
        ]
      : [
          { productId, quantity: 1, isCombo: false },
          { productId: product._id, quantity: 1, isCombo: false },
        ];
    createOrUpdateCart(user._id, payload).catch((err) =>
      console.error("Failed to update cart for combo:", err)
    );
    setSelectedIds((prev) => {
      const newSet = new Set(prev);
      if (checked) newSet.add(productId);
      else newSet.delete(productId);
      return newSet;
    });
  };

  return (
    <>
      <section className="w-full px-4 md:px-8 lg:px-16 py-8 bg-white">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-semibold mb-1">Build Your Combo</h2>
          <p className="text-sm text-gray-500">
            Select products to create your personalized combo with extra
            discounts!
          </p>
        </div>

        <div className="flex justify-end gap-3 mb-4">
          <PrevArrow onClick={() => sliderRef.current?.slickPrev()} />
          <NextArrow onClick={() => sliderRef.current?.slickNext()} />
        </div>

        <Slider ref={sliderRef} {...settings} className="w-full">
          {products.map((prod) => (
            <div key={prod._id} className="px-2">
              <ProductCard
                prod={prod}
                openSlideshow={openSlideshow}
                setShowAuthModal={setShowAuthModal}
                createOrUpdateCart={createOrUpdateCart}
                selectedIds={selectedIds}
                type="suggested"
                user={user}
                toggleSelect={toggleSelect}
                disableHover={true}
                preview={false}
              />
            </div>
          ))}
        </Slider>
      </section>

      {/* Slideshow Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
          <button
            onClick={closeSlideshow}
            className="absolute top-5 right-5 text-white text-3xl"
            aria-label="Close slideshow"
          >
            &times;
          </button>
          <div className="relative max-w-5xl w-full flex items-center justify-center">
            <button
              onClick={prev}
              className="absolute left-5 text-white text-4xl"
              aria-label="Previous image"
            >
              ‹
            </button>
            <img
              src={currentImages[currentIndex]}
              alt="Product slideshow"
              className="max-h-[80vh] rounded"
            />
            <button
              onClick={next}
              className="absolute right-5 text-white text-4xl"
              aria-label="Next image"
            >
              ›
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default SuggestedProducts;


import React, { useState, useEffect, useMemo, useRef } from "react";
import axios from "../utils/axiosConfig.js"
import ProductCard from "./homepage/product/ProductCard.jsx";
import Loading from "./Loading.jsx";
import Reveal from "./Reveal.jsx";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const PrevArrow = ({ onClick }) => (
  <button
    onClick={onClick}
    className="absolute left-0 top-1/2 z-20 -translate-y-1/2 bg-white rounded-full shadow p-2 hover:bg-gray-100 focus:outline-none"
    aria-label="Previous"
  >
    &#10094;
  </button>
);

const NextArrow = ({ onClick }) => (
  <button
    onClick={onClick}
    className="absolute right-0 top-1/2 z-20 -translate-y-1/2 bg-white rounded-full shadow p-2 hover:bg-gray-100 focus:outline-none"
    aria-label="Next"
  >
    &#10095;
  </button>
);

const SkinTypeModal = ({ isOpen, onClose, skinTypeCategoryId, skinTypeCategories }) => {
  const [skinTypeName, setSkinTypeName] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [suggestedProducts, setSuggestedProducts] = useState([]);

  const sliderRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    if (skinTypeCategories && skinTypeCategoryId) {
      const found = skinTypeCategories?.data?.find(
        (stCat) => String(stCat._id) === String(skinTypeCategoryId)
      );
      setSkinTypeName(found ? found.skinType : "");
    } else {
      setSkinTypeName("");
    }
  }, [skinTypeCategories, skinTypeCategoryId, isOpen]);

  useEffect(() => {
    if (!isOpen || !skinTypeCategoryId) return;
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const response = await axios.post("/product/get-products-by-skin-type", {
          skinTypeCategoryId,
        });
        console.log("Products by Skin Type Response:", response);
        setProducts(response?.data?.data|| []);
      } catch {
        setProducts([]);
      }
      setLoading(false);
    };
    fetchProducts();
  }, [skinTypeCategoryId, isOpen]);

  const suggestedProductIds = useMemo(() => {
    const allIds = [];
    products?.forEach((p) => {
      if (Array.isArray(p.suggestedProducts))
        allIds.push(...p.suggestedProducts);
    });
    return [...new Set(allIds.map(String))];
  }, [products]);

  useEffect(() => {
    if (!isOpen || suggestedProductIds.length === 0) return;
    const fetchSuggested = async () => {
      try {
        const res = await axios.post("/product/getAll", {
          ids: suggestedProductIds,
        });
        setSuggestedProducts(res?.data?.products || []);
      } catch {
        setSuggestedProducts([]);
      }
    };
    fetchSuggested();
  }, [suggestedProductIds, isOpen]);

  if (!isOpen) return null;

  const sliderSettings = {
    dots: true,
    arrows: true,
    infinite: products.length > 3,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: products.length > 2,
          dots: true,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          infinite: products.length > 1,
          dots: true,
        },
      },
    ],
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-start mt-12 py-12 justify-center z-50 scrollbar-hide"
      style={{
        paddingTop: "3vh",
        paddingLeft: "2.5vw",
        paddingRight: "2.5vw",
        overflowY: "auto",
        maxHeight: "94vh",
      }}
      onClick={onClose}
    >
      <Reveal animation="fadeInUp" duration={0.4}>
        <div
          className="bg-white shadow-xl relative overflow-y-auto flex flex-col"
          style={{
            width: "95vw",
            maxWidth: 1200,
            minHeight: "60vh",
            boxSizing: "border-box",
            maxHeight: "calc(100vh - 48px)",
            overflowY: "auto",
            padding: "1rem 2rem",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-600 hover:text-gray-900 text-3xl font-semibold"
            aria-label="Close modal"
          >
            &times;
          </button>
          <header className="text-center mb-8 px-4 sm:px-10 md:px-20">
            <h1 className="text-3xl font-bold text-gray-900 mb-1 truncate">
              {skinTypeName
                ? `Products in ${skinTypeName}`
                : "Browse Skin Type Products"}
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover products curated for this skin type category
            </p>
          </header>
          <main className="flex-grow overflow-hidden px-2 sm:px-6">
            {loading ? (
              <Loading />
            ) : products.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center space-y-4">
                <h2 className="text-2xl font-semibold text-gray-800">
                  No products available for this skin type category
                </h2>
                <p className="text-gray-500 max-w-md">
                  Meanwhile, explore our other categories and discover more amazing products curated just for you!
                </p>
                <button
                  onClick={onClose}
                  className="mt-4 px-6 py-2 bg-[#C21807] text-white shadow-md hover:opacity-90 transition-all duration-200"
                >
                  ← Back to Skin Types
                </button>
              </div>
            ) : (
              <Slider ref={sliderRef} {...sliderSettings} className="-mx-3">
                {products.map((product) => (
                  <div key={product._id} className="px-3 box-border">
                    <ProductCard prod={product} />
                  </div>
                ))}
              </Slider>
            )}

            {suggestedProducts.length > 0 && (
              <section className="mt-12 px-4 sm:px-10 md:px-20">
                <h2 className="text-2xl font-semibold mb-6 text-gray-900">
                  Suggested Products
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {suggestedProducts.map((product) => (
                    <ProductCard key={product._id} prod={product} />
                  ))}
                </div>
              </section>
            )}
          </main>
        </div>
      </Reveal>
    </div>
  );
};

export default SkinTypeModal;

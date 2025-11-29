// SearchByTagsProducts.jsx
import React, { useState, useEffect, useRef } from "react";
import ReactDOM from "react-dom";
import axios from "../../../utils/axiosConfig.js";
import ProductCard from "../product/ProductCard";
import Loading from "../../Loading.jsx";
import Reveal from "../../Reveal.jsx";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import LazyImage from "../../LazyImage.jsx";

// Custom arrows
const PrevArrow = ({ onClick }) => (
  <button
    aria-label="Previous"
    onClick={onClick}
    className="absolute left-0 top-1/2 z-20 -translate-y-1/2 bg-white rounded-full shadow p-2 hover:bg-gray-100 focus:outline-none"
  >
    &#10094;
  </button>
);

const NextArrow = ({ onClick }) => (
  <button
    aria-label="Next"
    onClick={onClick}
    className="absolute right-0 top-1/2 z-20 -translate-y-1/2 bg-white rounded-full shadow p-2 hover:bg-gray-100 focus:outline-none"
  >
    &#10095;
  </button>
);

const SearchByTagsProducts = ({
  isOpen,
  onClose,
  title,
  subtitle,
  blogContent,
  author,
}) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const sliderRef = useRef(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [currentImages, setCurrentImages] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (!isOpen || !title) return;

    let cancelled = false;

    const fetchProductsByTag = async () => {
      setLoading(true);
      try {
        const titleWords = title
          ? title.split(/\s+/).map((w) => w.toLowerCase())
          : [];
        const subtitleWords = subtitle
          ? subtitle.split(/\s+/).map((w) => w.toLowerCase())
          : [];
        const allTags = [...new Set([...titleWords, ...subtitleWords].filter(Boolean))];

        const res = await axios.post("/product/get-products-with-filters", {
          tags: allTags,
          page: 1,
          limit: 1000,
        });

        if (!cancelled) setProducts(res?.data?.data?.data || []);
      } catch (err) {
        console.error("Error:", err);
        if (!cancelled) setProducts([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchProductsByTag();
    return () => (cancelled = true);
  }, [isOpen, title, subtitle]);

  const openSlideshow = (images, index = 0) => {
    if (!images || images.length === 0) return;
    setCurrentImages(images);
    setCurrentImageIndex(index);
    setModalOpen(true);
  };

  const closeSlideshow = () => setModalOpen(false);
  const prevImage = () =>
    setCurrentImageIndex((i) => (i === 0 ? currentImages.length - 1 : i - 1));
  const nextImage = () =>
    setCurrentImageIndex((i) => (i === currentImages.length - 1 ? 0 : i + 1));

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
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <>
      {/* OVERLAY */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center z-40 overflow-y-auto hide-scrollbar"
        onClick={onClose}
      >
        <Reveal animation="fadeInUp" duration={0.4}>
          {/* LANDSCAPE MODAL */}
          <div
            className="
              bg-white shadow-2xl relative rounded-xl overflow-hidden 
              w-[95vw] 
              max-w-[1600px]
              mt-[200px]
              mb-10
              h-[90vh]
              flex flex-col
              p-8
              hide-scrollbar
            "
            onClick={(e) => e.stopPropagation()}
          >
            {/* CLOSE BUTTON */}
            <button
              onClick={onClose}
              className="absolute top-4 right-6 text-gray-600 hover:text-gray-900 text-3xl font-bold"
            >
              &times;
            </button>

            {/* CONTENT AREA SCROLLABLE */}
            <div className="overflow-y-auto pr-4 hide-scrollbar">
              <div className="max-w-[1000px] mx-auto">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-3 text-center">
                  {title}
                </h1>

                {subtitle && (
                  <p className="text-gray-600 mb-4 text-lg text-center">{subtitle}</p>
                )}

                {author && (
                  <p className="mb-6 text-sm text-gray-600 italic text-center">
                    ✍️ Written by <span className="font-semibold">{author}</span>
                  </p>
                )}

                {blogContent && (
                  <div
                    className="blog-content prose max-w-none"
                    dangerouslySetInnerHTML={{ __html: blogContent }}
                  ></div>
                )}

                <div className="relative my-6 h-1 bg-gray-300 overflow-hidden rounded-full">
                  <div className="absolute top-0 left-0 h-1 w-1/3 bg-gradient-to-r from-[#86A17F] via-[#C21807] to-[#86A17F] animate-rulerSlide"></div>
                </div>

                <div
                  className="flex flex-col items-center justify-center cursor-pointer animate-bounce-slow"
                  onClick={() => {
                    const productSection = document.getElementById("product-section");
                    if (productSection)
                      productSection.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <span className="text-gray-500 mb-1 text-sm">
                    Scroll to see products
                  </span>
                  <svg
                    className="w-6 h-6 text-gray-500"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </div>

                {/* PRODUCTS */}
                <div id="product-section" className="mt-10">
                  <header className="text-center mb-6">
                    <h2 className="text-3xl font-bold text-gray-900">Recommended Products</h2>
                    <p className="text-sm text-gray-500">Products related to this article</p>
                  </header>

                  <main className="pb-8">
                    {loading ? (
                      <Loading />
                    ) : products?.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                        <h3 className="text-2xl font-semibold text-gray-800">
                          No products found
                        </h3>
                        <p className="text-gray-500 max-w-md">
                          Try exploring other sections.
                        </p>
                        <button
                          onClick={onClose}
                          className="px-6 py-2 bg-[#C21807] text-white shadow-md hover:opacity-90"
                        >
                          ← Back
                        </button>
                      </div>
                    ) : (
                      <div className="-mx-3">
                        <Slider ref={sliderRef} {...sliderSettings}>
                          {products.map((product) => (
                            <div key={product._id} className="px-3">
                              <div
                                onClick={() => openSlideshow(product.images || [], 0)}
                                className="cursor-pointer"
                              >
                                <ProductCard prod={product} preview={false} />
                              </div>
                            </div>
                          ))}
                        </Slider>
                      </div>
                    )}
                  </main>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* IMAGE SLIDESHOW */}
      {modalOpen &&
        ReactDOM.createPortal(
          <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 px-4">
            <button
              className="absolute top-6 right-6 text-white text-3xl"
              onClick={closeSlideshow}
            >
              &times;
            </button>

            <div className="relative max-w-3xl w-full flex items-center justify-center">
              <button
                className="absolute left-5 text-white text-4xl"
                onClick={prevImage}
              >
                &#8249;
              </button>

              <LazyImage
                src={currentImages[currentImageIndex]}
                alt=""
                className="max-h-[80vh] shadow-lg rounded-lg object-contain"
                style={{ maxWidth: "100%" }}
              />

              <button
                className="absolute right-5 text-white text-4xl"
                onClick={nextImage}
              >
                &#8250;
              </button>
            </div>
          </div>,
          document.getElementById("modal-root")
        )}
    </>
  );
};

export default SearchByTagsProducts;

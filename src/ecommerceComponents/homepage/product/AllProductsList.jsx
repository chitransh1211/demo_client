import React, { useState, useEffect, useRef } from "react";
import { useProductContext } from "../../../context/ProductContext";
import { MdArrowBackIos, MdArrowForwardIos } from "react-icons/md";
import ProductCard from "./ProductCard";
import Loading from "../../Loading";
import { useAppConfig } from "../../../context/AppConfigContext";

const NextArrowBtn = ({ onClick }) => (
  <button
    onClick={onClick}
    className="text-3xl text-gray-700 hover:text-opacity-70 transform transition-transform duration-300 hover:translate-x-1"
  >
    <MdArrowForwardIos />
  </button>
);

const PrevArrowBtn = ({ onClick }) => (
  <button
    onClick={onClick}
    className="text-3xl text-gray-700 hover:text-opacity-70 transform transition-transform duration-300 hover:-translate-x-1"
  >
    <MdArrowBackIos />
  </button>
);

const AllProductsList = ({ setShowAuthModal }) => {
  const { products, loading: contextLoading } = useProductContext();
  const [loading, setLoading] = useState(false);
  const [allProducts, setAllProducts] = useState(products || []);
  const { config } = useAppConfig();

  useEffect(() => {
    setAllProducts(products);
  }, [products]);

  // Pagination state
  const productsPerPage = 8;
  const totalPages = Math.ceil((allProducts?.length || 0) / productsPerPage);
  const [currentPage, setCurrentPage] = useState(1);

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  // Products for current "slide"
  const startIndex = (currentPage - 1) * productsPerPage;
  const currentProducts = allProducts?.slice(startIndex, startIndex + productsPerPage);

  // Animation state
  const [transitioning, setTransitioning] = useState(false);
  useEffect(() => {
    if (transitioning) {
      const timeout = setTimeout(() => setTransitioning(false), 500);
      return () => clearTimeout(timeout);
    }
  }, [transitioning]);

  // Slideshow modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [currentImages, setCurrentImages] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openSlideshow = (images) => {
    setCurrentImages(images?.length ? images : []);
    setCurrentImageIndex(0);
    setModalOpen(true);
  };

  const closeSlideshow = () => {
    setModalOpen(false);
    setCurrentImages([]);
  };

  const prevImage = () =>
    setCurrentImageIndex((prev) =>
      prev === 0 ? currentImages.length - 1 : prev - 1
    );

  const nextImage = () =>
    setCurrentImageIndex((prev) =>
      prev === currentImages.length - 1 ? 0 : prev + 1
    );

  const sectionCard =
    "p-6 shadow-xl bg-white bg-opacity-80 border border-purple-100";

  return (
    <div
      className={`product-slider items-start px-4 py-14 relative ${sectionCard}`}
      id="allProducts"
    >
      {/* Heading */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-1">Explore Our Range</h2>
        <div className="w-16 h-[3px] bg-black mx-auto mb-3 rounded-full"></div>
        <p className="text-gray-500 text-lg">Shop The Lineup</p>
      </div>

      {/* Controls (Top Right) */}
      <div className="flex justify-end gap-4 pr-4 mb-6">
        <PrevArrowBtn
          onClick={() => {
            setTransitioning(true);
            handlePrevPage();
          }}
        />
        <NextArrowBtn
          onClick={() => {
            setTransitioning(true);
            handleNextPage();
          }}
        />
      </div>

      {/* Animated Product Grid */}
      <div
        className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 transition-all duration-500 ease-in-out ${
          transitioning ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
        }`}
      >
        {loading || contextLoading ? (
          <Loading />
        ) : (
          currentProducts?.map((product, index) => (
            <ProductCard
              prod={product}
              key={index}
              openSlideshow={openSlideshow}
              setShowAuthModal={setShowAuthModal}
            />
          ))
        )}
      </div>

      {/* Page indicator */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-6 space-x-2">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentPage === i + 1 ? "bg-black" : "bg-gray-400"
              }`}
            />
          ))}
        </div>
      )}

      {/* Slideshow Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
          <button
            className="absolute top-5 right-5 text-white text-3xl"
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
            <img
              src={currentImages[currentImageIndex]}
              alt="Product"
              className="max-h-[80vh] shadow-lg"
            />
            <button
              className="absolute right-5 text-white text-4xl"
              onClick={nextImage}
            >
              &#8250;
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllProductsList;

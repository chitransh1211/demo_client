import React, { useState, useRef } from "react";
import { useProductContext } from "../../../context/ProductContext";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import { MdArrowBackIos } from "react-icons/md";
import { MdArrowForwardIos } from "react-icons/md";
import ReactDOM from "react-dom";

import ProductCard from "./ProductCard";
import LazyImage from "../../LazyImage";

const CARD_WIDTH = 120; // 18rem
const CARD_MARGIN = 32; // px

const ProductGrid = ({ setShowAuthModal, showAuthModal }) => {
  const { products, loading } = useProductContext();

  const [modalOpen, setModalOpen] = useState(false);
  const [currentImages, setCurrentImages] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const sliderRef = useRef(null);

  // Slideshow handlers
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

  const settings = {
    infinite: true,
    speed: 700,
    slidesToShow: 4,
    slidesToScroll: 1,

    adaptiveHeight: true,
    arrows: false,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };
  const sectionCard =
    " p-6 shadow-xl bg-[#FFFFFF] bg-opacity-100 border h-full";

  return (
    <div
      id="featuredProducts"
      className={`product-slider items-start px-4 py-14 relative ${sectionCard} `}
    >
      {/* Heading */}
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold mb-2">Latest Arrivals</h2>

        {/* Divider */}
        <div className="flex justify-center mb-2">
          <div className="w-20 h-[3px] bg-[#000000] rounded-full"></div>
        </div>

        <p className="text-gray-500 text-xl">
          "It’s Here. It’s Hot. Just Dropped."
        </p>
      </div>

      {/* Controls */}
      <div className="flex justify-end gap-4 pr-4 mb-6">
        <PrevArrowBtn onClick={() => sliderRef.current?.slickPrev()} />
        <NextArrowBtn onClick={() => sliderRef.current?.slickNext()} />
      </div>

      {/* Carousel */}
      <Slider ref={sliderRef} {...settings} className="!px-2">
        {products?.map((product, index) => (
          <ProductCard
            key={index}
            prod={product}
            openSlideshow={openSlideshow}
            setShowAuthModal={setShowAuthModal}
            preview={false}
          />
        ))}
      </Slider>

      {/* Slideshow Modal */}
      {modalOpen &&
        ReactDOM.createPortal(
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
              <LazyImage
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
          </div>,
          document.getElementById("modal-root")
        )}
    </div>
  );
};

export default ProductGrid;

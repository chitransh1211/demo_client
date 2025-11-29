import React, { useRef, useState, useEffect } from "react";
import Slider from "react-slick";
import { Link } from "react-router-dom";
import { MdArrowBackIos, MdArrowForwardIos } from "react-icons/md";
import { useCategory } from "../context/CategoryContext";
import { useAppConfig } from "../context/AppConfigContext";
import Marquee from "./CategoryMarquee";
import axios from "../utils/axiosConfig.js";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Reveal from "./Reveal.jsx";
import CategoryModal from "./homepage/CategoryPage.jsx";
import SkinTypeModal from "./SkinTypePage.jsx";
import LazyImage from "./LazyImage.jsx";


const NextArrowBtn = ({ onClick }) => (
  <button
    onClick={onClick}
    className="text-3xl text-gray-700 hover:text-opacity-70 transform transition-transform duration-300 hover:translate-x-1"
    aria-label="Next"
  >
    <MdArrowForwardIos />
  </button>
);


const PrevArrowBtn = ({ onClick }) => (
  <button
    onClick={onClick}
    className="text-3xl text-gray-700 hover:text-opacity-70 transform transition-transform duration-300 hover:-translate-x-1"
    aria-label="Previous"
  >
    <MdArrowBackIos />
  </button>
);


const CategorySlider = () => {
  const sliderRef = useRef(null);
  const { config } = useAppConfig();
  const messages = config?.[0]?.marquee2 || [];
  const { categories } = useCategory();
  const categoryList = categories?.data || [];


  const [activeTab, setActiveTab] = useState("name"); // 'name' | 'skinType'
  const [skinTypes, setSkinTypes] = useState([]);
  const [isModalOpen, setModalOpen] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [selectedSkinTypeId, setSelectedSkinTypeId] = useState(null);


  // Fetch all skin type categories when tab switches to skinType
  useEffect(() => {
    if (activeTab === "skinType") {
      axios
        .get("/skin-type-category/all") // Correct API to fetch all skin type categories
        .then((res) => {
          setSkinTypes(res.data?.data || []);
        })
        .catch((err) => {
          console.error("Error fetching skin types:", err);
          setSkinTypes([]);
        });
    }
  }, [activeTab]);


  // Reset modal selections on tab change
  useEffect(() => {
    setSelectedCategoryId(null);
    setSelectedSkinTypeId(null);
    setModalOpen(false);
  }, [activeTab]);


  const count = activeTab === "name" ? categoryList.length : skinTypes.length;
  const isCentered = count < 4;


  const settings = {
    dots: false,
    infinite: count > 3,
    speed: 700,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: count > 1,
    autoplaySpeed: 2500,
    centerMode: isCentered,
    centerPadding: count === 1 ? "30%" : count === 2 ? "15%" : "0px",
    arrows: count > 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          centerMode: count < 3,
          centerPadding: count === 1 ? "25%" : count === 2 ? "10%" : "0px",
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          centerMode: true,
          centerPadding: "20%",
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          centerMode: true,
          centerPadding: "15%",
        },
      },
    ],
  };


  const handleCategoryClick = (id) => {
    setSelectedCategoryId(id);
    setModalOpen(true);
  };


  // Instead of setting skin type name string, set the skin type category ID
  const handleSkinTypeClick = (skinTypeId) => {
    setSelectedSkinTypeId(skinTypeId);
    setModalOpen(true);
  };


  return (
    <section className="relative w-full bg-white py-12">
      {/* Header */}
      <div className="text-center mb-6 px-4">
        <h2 className="text-3xl font-bold text-black mb-2">
          Explore Our Categories
        </h2>
        <div className="w-16 h-[3px] bg-black mx-auto mb-3 rounded-full"></div>
        <p className="text-gray-500 text-lg">It’s Here. It’s Hot. Just Dropped.</p>
      </div>


      {/* Tabs */}
      <div className="flex justify-center mb-8 relative">
        <div className="absolute bottom-0 left-0 right-0"></div>


        <div className="flex gap-0 relative z-10">
          <button
            onClick={() => setActiveTab("name")}
            className={`px-6 py-3 text-md font-medium transition-all duration-300 border-b-2 ${
              activeTab === "name"
                ? "border-black text-black"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            By Name
          </button>


          {/* Separator */}
          <div className="w-px bg-gray-300 my-2"></div>


          <button
            onClick={() => setActiveTab("skinType")}
            className={`px-6 py-3 text-md font-medium transition-all duration-300 border-b-2 ${
              activeTab === "skinType"
                ? "border-black text-black"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            By Skin Type
          </button>
        </div>
      </div>


      {/* Arrows */}
      {count > 1 && (
        <div className="flex justify-end gap-4 pr-4 mb-6">
          <PrevArrowBtn onClick={() => sliderRef.current?.slickPrev()} />
          <NextArrowBtn onClick={() => sliderRef.current?.slickNext()} />
        </div>
      )}


      {/* Slider */}
      <div className="relative -mx-3 px-8">
        <Slider ref={sliderRef} {...settings}>
          {activeTab === "name"
            ? categoryList.map((cat) => (
                <div key={cat._id} className="px-3">
                  <div
                    onClick={() => handleCategoryClick(cat._id)}
                    className="relative group rounded-lg shadow-lg cursor-pointer"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleCategoryClick(cat._id);
                    }}
                  >
                    <LazyImage
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-72 object-cover transform transition-transform duration-700 group-hover:scale-125"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-white p-4 transition-all duration-500 sm:opacity-0 sm:translate-y-6 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 opacity-100 translate-y-0">
                      <h3 className="text-lg font-semibold mb-1">{cat.name}</h3>
                      {cat.description && (
                        <p className="text-sm text-gray-200 line-clamp-2">
                          {cat.description}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))
            : skinTypes?.map(({ _id, skinType, skinTypeDescription, skinTypeMedia }) => (
                <div key={_id} className="px-3">
                  <Link
                    onClick={() => handleSkinTypeClick(_id)}
                    to="#"
                    className="focus:outline-none"
                  >
                    <div className="relative overflow-hidden group shadow-lg cursor-pointer">
                      <LazyImage
                        src={
                          skinTypeMedia ||
                          "https://via.placeholder.com/400x288?text=No+Image"
                        }
                        alt={skinType}
                        className="w-full h-72 object-cover transform transition-transform duration-700 group-hover:scale-125"
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-white p-4 transition-all duration-500 sm:opacity-0 sm:translate-y-6 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 opacity-100 translate-y-0">
                        <h3 className="text-lg font-semibold mb-1">{skinType}</h3>
                        {skinTypeDescription && (
                          <p className="text-sm text-gray-200 line-clamp-2">
                            {skinTypeDescription}
                          </p>
                        )}
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
        </Slider>
      </div>


      <Marquee texts={messages} />


      {/* Conditionally Render Modals */}
      {activeTab === "name" && isModalOpen && selectedCategoryId && (
        <CategoryModal
          isOpen={isModalOpen}
          onClose={() => setModalOpen(false)}
          categoryId={selectedCategoryId}
          categories={categories}
        />
      )}
      {activeTab === "skinType" && isModalOpen && selectedSkinTypeId && (
        <SkinTypeModal
          isOpen={isModalOpen}
          onClose={() => setModalOpen(false)}
          skinTypeCategoryId={selectedSkinTypeId}
          skinTypeCategories={{ data: skinTypes }}
        />
      )}
    </section>
  );
};


export default CategorySlider;
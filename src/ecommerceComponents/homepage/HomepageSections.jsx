import React, { useState } from "react";
import { useAppConfig } from "../../context/AppConfigContext";
import Slider from "react-slick";
import SearchByTagsProducts from "./product/SearchBytagsProducts";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import LazyVideo from "../LazyVideo";
import ReactDOM from "react-dom";


const chunkArray = (array, size) => {
  const result = [];
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }
  return result;
};

const isVideoLink = (url = "") => {
  return /\.(mp4|webm|ogg|mov)$/i.test(url) || url.includes("/video/upload/");
};

export default function HomepageCarousel() {
  const { config } = useAppConfig();
  const sections = config?.[0]?.homepageSections || [];
  const slides = chunkArray(sections, 4);

  const [openModal, setOpenModal] = useState(false);
  const [selectedTile, setSelectedTile] = useState({});

  const settings = {
    dots: true,
    arrows: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 15000,
    adaptiveHeight: true,
  };

  const handleOpenModal = (section) => {
    setSelectedTile(section);
    console.log("Selected Tile:", section);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setSelectedTile({});
  };

  return (
    <div className="my-12 px-4">
      <Slider {...settings}>
        {slides.map((group, slideIndex) => (
          <div key={slideIndex} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              {group.map((section, index) => (
                <div
                  key={index}
                  className="relative h-64 rounded-lg overflow-hidden shadow-lg"
                >
                  {isVideoLink(section.mediaLink) ? (
                    <LazyVideo
                      src={section.mediaLink}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : (
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url(${section.mediaLink})` }}
                    />
                  )}

                  <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-between p-4 text-white z-10">
                    <div>
                      <h3 className="text-xl font-semibold">{section.title}</h3>
                      <p className="mt-2 text-sm">{section.subtitle}</p>
                    </div>
                    {section.hasButton && (
                      <button
                        onClick={() => handleOpenModal(section)}
                        className="mt-4 inline-flex items-center text-[#000000] bg-white w-36 text-sm px-3 py-1 justify-center transition duration-300 ease-in-out hover:bg-[#C21807] hover:text-white hover:shadow-lg hover:scale-105"
                      >
                        Learn More
                        <svg
                          className="w-4 h-4 ml-1"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </Slider>
{/* PORTAL for modal */}
{openModal &&
  ReactDOM.createPortal(
    <SearchByTagsProducts
      isOpen={openModal}
      onClose={handleCloseModal}
      title={selectedTile.title}
      subtitle={selectedTile.subtitle}
      blogContent={selectedTile.blogContent}
      author={selectedTile.author}
    />,
    document.getElementById("modal-root")
  )
}

    </div>
  );
}

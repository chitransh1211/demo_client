import React from "react";
import Slider from "react-slick";
import { useAppConfig } from "../../context/AppConfigContext";
import {
  FaStar,
  FaStarHalfAlt,
  FaRegStar,
  FaArrowLeft,
  FaArrowRight,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import LazyVideo from "../LazyVideo";
import LazyImage from "../LazyImage";

// ✨ Custom arrow components
const NextArrow = ({ onClick }) => (
  <button
    onClick={onClick}
    className="absolute right-[-40px] top-1/2 transform -translate-y-1/2 text-gray-700 hover:text-black transition-all duration-300 hover:translate-x-1"
  >
    <FaArrowRight size={26} />
  </button>
);

const PrevArrow = ({ onClick }) => (
  <button
    onClick={onClick}
    className="absolute left-[-40px] top-1/2 transform -translate-y-1/2 text-gray-700 hover:text-black transition-all duration-300 hover:-translate-x-1"
  >
    <FaArrowLeft size={26} />
  </button>
);

const TestimonialItem = ({ author, content, authorImage, rating }) => {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;

  for (let i = 0; i < fullStars; i++)
    stars.push(
      <FaStar key={"f" + i} className="text-[#facc15] drop-shadow-md" />
    );
  if (hasHalf)
    stars.push(
      <FaStarHalfAlt key="half" className="text-[#facc15] drop-shadow-md" />
    );
  while (stars.length < 5)
    stars.push(
      <FaRegStar key={"e" + stars.length} className="text-[#facc15]" />
    );

  return (
    <div className="flex flex-col items-center text-center p-8 bg-white rounded-2xl shadow-lg max-w-lg mx-auto 
              h-[300px] overflow-hidden
                transition-transform transform hover:scale-[1.03] hover:shadow-2xl duration-500 ease-out animate-fadeIn">

      <p className="mb-4 text-xl italic text-gray-700 font-serif leading-relaxed">
        “{content}”
      </p>
      <div className="flex gap-1 mb-4">{stars}</div>
      <LazyImage
        src={authorImage}
        alt={author}
        className="w-16 h-16 rounded-full object-cover border-2 border-[#facc15] shadow-md"
      />
      <p className="mt-3 font-semibold text-gray-900 text-lg">{author}</p>
    </div>
  );
};

const VerticalReelItem = ({ productId, videoSrc }) => {
  if (!productId) {
    return (
      <div className="h-[500px] bg-gray-200 flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="relative h-[500px] w-[300px] mx-auto rounded-lg overflow-hidden shadow-lg">
      <LazyVideo
        src={videoSrc}
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover"
      />
      <Link to={`/product/${productId?._id}`}>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
          <h3 className="text-md font-bold">{productId?.name}</h3>
          <p className="mt-1 text-sm font-semibold">
            ₹{productId?.finalPrice?.toFixed(2)}
          </p>
          {productId.images?.[0] && (
            <LazyImage
              src={productId?.images[0]}
              alt={productId?.name}
              className="w-20 h-20 rounded-md mt-3 object-cover border-2 border-white"
            />
          )}
        </div>
      </Link>
    </div>
  );
};

const NextArrowBtn = ({ onClick }) => (
  <button
    onClick={onClick}
    className="hidden sm:block absolute right-[-28px] top-1/2 transform -translate-y-1/2 hover:text-black transition-all duration-300 hover:translate-x-1 p-1 "
    aria-label="Next"
  >
    <FaArrowRight size={32} />
  </button>
);

const PrevArrowBtn = ({ onClick }) => (
  <button
    onClick={onClick}
    className="hidden sm:block absolute left-[-28px] top-1/2 -translate-y-1/2 p-1 transform transition-transform duration-300 hover:-translate-x-1 text-black"
    aria-label="Prev"
  >
    <FaArrowLeft size={32} />
  </button>
);

const VerticalReelsCarousel = ({ reels }) => {
  const settings = {
    dots: false,
    arrows: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    nextArrow: <NextArrowBtn />,
    prevArrow: <PrevArrowBtn />,
    responsive: [
      {
        breakpoint: 680, // mobile breakpoint
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          infinite: reels.length > 1,
          dots: true,
          arrows: true, // enables arrows on mobile
        },
      },
    ],
  };
  console.log("Reels Data:", reels);

  return (
    <div className="w-full relative">
      <Slider {...settings} className="px-4">
        {reels.map(({ productId, link }, idx) => (
          <VerticalReelItem key={idx} productId={productId} videoSrc={link} />
        ))}
      </Slider>
    </div>
  );
};

export default function TestimonialsAndReels() {
  const { config } = useAppConfig();
  const testimonials = config?.[0]?.testimonials || [];
  const reels = config?.[0]?.reels || [];

  const testimonialSettings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 7000,
    pauseOnHover: true,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,

    responsive: [
      {
        breakpoint: 640, // mobile
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: true,
          dots: true,
        },
      },
    ],
  };

  return (
    <section className="max-w-9xl mx-auto mt-4 mb-6 px-4 sm:px-6 lg:px-8">
      {/* ✨ Testimonials Section */}
      <h2 className="text-center text-3xl font-extrabold text-gray-900 mb-4">
        What Our Customers Say
      </h2>
      <div className="w-40 h-1 bg-[#000000] mx-auto mb-10" />

      <div className="relative max-w-5xl mx-auto h-auto">
        <Slider {...testimonialSettings}>
          {testimonials.map((t, idx) => (
            <div key={idx} className="px-3">
              <TestimonialItem {...t} />
            </div>
          ))}
        </Slider>
      </div>

      {/* ✨ Reels Section */}
      <h2 className="text-center text-3xl font-extrabold text-gray-900 mt-20 mb-4">
        Featured Reels
      </h2>
      <div className="w-20 h-1 bg-[#000000] mx-auto mb-10" />
      <VerticalReelsCarousel reels={reels} />
    </section>
  );
}

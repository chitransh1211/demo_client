import { useEffect, useState, useMemo } from "react";
import { useAppConfig } from "../../context/AppConfigContext";
import BannerSkeleton from "../BannerSkeleton";
import LazyImage from "../LazyImage";
import LazyVideo from "../LazyVideo";

export default function BannerSection() {
  const { config } = useAppConfig();
  const banner = config?.[0].banner;
  console.log("Banner Config:", config);

  // Extract all mobile and desktop media (images + videos)
  const mobileMedia = useMemo(() => {
    const img = banner?.images?.mobile || [];
    const vid = banner?.videos?.mobile || [];
    return [...img, ...vid];
  }, [banner]);

  const desktopMedia = useMemo(() => {
    const img = banner?.images?.desktop || [];
    const vid = banner?.videos?.desktop || [];
    return [...img, ...vid];
  }, [banner]);

  // Responsive aspect ratio and media selection setup
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const isMobileView = windowWidth < 768;
  const isTabletView = windowWidth >= 768 && windowWidth < 1024;

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Choose media and aspect ratio according to viewport
  const mediaArray = isMobileView ? mobileMedia : desktopMedia;

  // Aspect ratios: mobile 9:16, tablet 4:3, desktop 16:9
  const aspectRatio = isMobileView ? 9 / 16 : isTabletView ? 4 / 3 : 16 / 9;

  // Carousel logic
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (mediaArray.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % mediaArray.length);
      }, 8000);
      return () => clearInterval(interval);
    }
  }, [mediaArray.length]);

  const isVideo = (src) => /\.(mp4|webm|ogg)$/i.test(src);

  // Handlers for arrow navigation
  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + mediaArray.length) % mediaArray.length);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % mediaArray.length);
  };

  // Fallback if no media configured
  if (!banner || (mobileMedia.length === 0 && desktopMedia.length === 0)) {
    return (
      <section
        aria-label="Banner carousel loading"
        className="relative w-full overflow-hidden mt-6"
        style={{
          paddingTop: `${100 / aspectRatio}%`,
        }}
      >
        <BannerSkeleton />
      </section>
    );
  }

  return (
    <section
      aria-label="Banner carousel"
      className="relative w-full overflow-hidden"
      style={{
        paddingTop: `${100 / aspectRatio}%`, // Maintain aspect ratio with padding-top trick
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-30 z-10" />

      {/* Media slides */}
      <div className="absolute inset-0 z-20">
        {mediaArray.map((src, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentIndex ? "opacity-100 z-20" : "opacity-0 z-10 pointer-events-none"
            }`}
          >
            {isVideo(src) ? (
              <LazyVideo
                src={src}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
                style={{ objectPosition: "center center" }}
              />
            ) : (
              <LazyImage
                src={src}
                alt={`Banner Slide ${idx + 1}`}
                className="w-full h-full object-cover"
                style={{ objectPosition: "center center" }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Arrow buttons outside the media fade container for constant visibility */}
      <div className="absolute inset-0 z-30 flex items-center justify-between px-4 md:px-8 pointer-events-none">
        <button
          aria-label="Previous Slide"
          onClick={prevSlide}
          className="p-2 transition-colors text-white focus:outline-none pointer-events-auto"
          style={{ backdropFilter: "blur(4px)" }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          aria-label="Next Slide"
          onClick={nextSlide}
          className="p-2 transition-colors text-white focus:outline-none pointer-events-auto"
          style={{ backdropFilter: "blur(4px)" }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Dots Navigation */}
      {mediaArray.length > 1 && (
        <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 z-30 flex space-x-3">
          {mediaArray.map((_, idx) => (
            <button
              key={idx}
              aria-label={`Go to slide ${idx + 1}`}
              onClick={() => setCurrentIndex(idx)}
              className={`w-3 h-3 rounded-full transition-all ${
                idx === currentIndex ? "bg-[#C21807] scale-125" : "bg-[#C21807]/60"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}

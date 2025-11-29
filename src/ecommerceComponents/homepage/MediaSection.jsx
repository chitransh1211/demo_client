import React, { useRef } from "react";

const reelVideos = [
  "insta1.mp4",
  "insta2.mp4",
  "insta0.mp4",
  "insta3.mp4",
  "insta4.mp4"
];

const MediaShowcase = () => {
  const landscapeVideoRef = useRef(null);

  const handleMouseEnter = () => {
    if (landscapeVideoRef.current) {
      landscapeVideoRef.current.pause();
    }
  };

  const handleMouseLeave = () => {
    if (landscapeVideoRef.current) {
      landscapeVideoRef.current.play();
    }
  };

  return (
    <div className="w-full bg-[#FFFFFF] backdrop-blur">
      {/* Landscape video player above first section */}
      <section
        className="w-full relative overflow-hidden"
        style={{ aspectRatio: "16 / 9" }}
      >
        <video
          ref={landscapeVideoRef}
          src="https://res.cloudinary.com/daonfcqgj/video/upload/v1756561736/Untitled_design_omvvuh.mp4"
          muted
          loop
          autoPlay
          playsInline
          className="w-full h-full object-cover"
          // onMouseEnter={handleMouseEnter}
          // onMouseLeave={handleMouseLeave}
        />
      </section>

      {/* Section 1: Two-part horizontal image partition with gap */}
      <section className="flex flex-col md:flex-row gap-4 w-full py-6">
        <div className="flex-1 overflow-hidden shadow-lg transform transition-transform duration-300 hover:scale-105 cursor-pointer">
          <img
            src="https://res.cloudinary.com/daonfcqgj/image/upload/v1756561817/2_yt3cxy.png"
            alt="Left Image"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 overflow-hidden shadow-lg transform transition-transform duration-300 hover:scale-105 cursor-pointer">
          <img
            src="https://res.cloudinary.com/daonfcqgj/image/upload/v1756561815/1_gir0y3.png"
            alt="Right Image"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Section 2: Five video reels, gap and slider if overflow */}
      <section className="w-full mb-6">
        <div
          className="
            flex gap-4 overflow-x-auto pb-2 hide-scrollbar
            md:grid md:grid-cols-5 md:gap-4 md:overflow-x-visible
          "
        >
        </div>
      </section>
    </div>
  );
};

export default MediaShowcase;

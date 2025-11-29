import { useEffect, useRef, useState } from "react";
import { VscDebugBreakpointLogUnverified } from "react-icons/vsc";

const marqueeAnimation = (element, elementWidth, windowWidth) => {
  element.animate(
    [
      { transform: `translateX(${windowWidth}px)` },
      { transform: `translateX(-${elementWidth}px)` },
    ],
    {
      duration: 40000,
      easing: "linear",
      iterations: Infinity, // true infinite
    }
  );
};

const Marquee = ({ texts = [] }) => {
  const skillsElementRef = useRef(null);
  const [windowWidth, setWindowWidth] = useState(0);

  useEffect(() => {
    setWindowWidth(window.innerWidth);

    if (skillsElementRef.current) {
      const elementWidth =
        skillsElementRef.current.getBoundingClientRect().width;
      marqueeAnimation(skillsElementRef.current, elementWidth, windowWidth);
    }

    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [windowWidth, texts]); // add texts so if props change, it updates

  // Repeat texts array so seamless loop
  const repeatedTexts = [...texts, ...texts];

  return (
    <div className="relative overflow-x-hidden bg-white">
      <div
        id="marquee"
        className="w-max whitespace-nowrap p-2"
        ref={skillsElementRef}
      >
        <div className="flex gap-[40px] text-black"> {/* huge gap! */}
          {repeatedTexts.map((text, index) => (
            <span
              key={index}
              className="flex items-center text-base text-[#1F1F1F] font-medium"
            >
              <VscDebugBreakpointLogUnverified /> {text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Marquee;

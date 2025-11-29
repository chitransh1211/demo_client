import React, { useState, useEffect } from "react";
import { useAppConfig } from "../../context/AppConfigContext";

import {
  FaBeer,
  FaUser,
  FaShoppingCart,
  FaHeart,
  FaCheckCircle,
} from "react-icons/fa";
import {
  IoIosStar,
  IoIosArrowDown,
  IoIosArrowUp,
  IoIosHome,
  IoMdSettings,
} from "react-icons/io";
import {
  MdFavorite,
  MdHome,
  MdInfo,
  MdSearch,
  MdHelpOutline,
} from "react-icons/md";
import {
  AiOutlineSmile,
  AiOutlineUser,
  AiOutlineArrowRight,
  AiOutlineCheck,
} from "react-icons/ai";
import { RiShoppingCartLine, RiStarLine } from "react-icons/ri";
import { BiCategory } from "react-icons/bi";

export const iconsMap = {
  FaBeer,
  FaUser,
  FaShoppingCart,
  FaHeart,
  FaCheckCircle,
  IoIosStar,
  IoIosArrowDown,
  IoIosArrowUp,
  IoIosHome,
  IoMdSettings,
  MdFavorite,
  MdHome,
  MdInfo,
  MdSearch,
  MdHelpOutline,
  AiOutlineSmile,
  AiOutlineUser,
  AiOutlineArrowRight,
  AiOutlineCheck,
  RiShoppingCartLine,
  RiStarLine,
  BiCategory,
};

const IconList = ({ icons }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 640);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener("resize", handleResize);
    // Cleanup listener on unmount
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const itemsPerPage = isMobile ? 3 : 6;
  const itemWidth = `calc(100% / ${itemsPerPage})`;

  return (
    <div className="flex overflow-x-auto gap-6 px-8 py-6 scrollbar-hide mt-12 bg-[#4c1d95] mb-8">
      {icons.map(({ iconName, text }, idx) => {
        const IconComponent = iconsMap[iconName];
        if (!IconComponent) return null;

        return (
          <div
            key={idx}
            className="flex flex-col items-center justify-center flex-shrink-0 text-center select-none"
            style={{ minWidth: itemWidth, maxWidth: itemWidth }}
          >
            <div className="text-5xl text-white mb-1">
              <IconComponent />
            </div>
            <div className="text-sm text-white">{text}</div>
          </div>
        );
      })}
    </div>
  );
};

export default function HomepageIcons() {
  const { config } = useAppConfig();
  const homepageIcons = config?.[0]?.homepageIcons || [];

  return (
    <div>
      <IconList icons={homepageIcons} />
    </div>
  );
}

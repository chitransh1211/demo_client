import React, { useEffect, useState, useRef } from "react";
import { useAppConfig } from "../../context/AppConfigContext";
import { useProductContext } from "../../context/ProductContext";
import { Link } from "react-router-dom";
import axios from "../../utils/axiosConfig.js";
import Currency from "../Currency.jsx";
import { FiMoreVertical } from "react-icons/fi";
import Banner from "../Banner2.jsx";
import LazyImage from "../LazyImage.jsx";

// Add your mobile logo here
const MOBILE_LOGO_URL = "/logo4.png"; // Replace with actual path

const DEBOUNCE_MS = 500;

const MENU_OPTIONS = [
  { label: "Contact Us", link: "/contact" },
  { label: "About Us", link: "/about" },
  // Add more options as needed
];

const MainNavbar = ({ setShowAuthModal, isScrolled, isHome }) => {
  const { config } = useAppConfig();
  const { filterProducts } = useProductContext();

  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);

  const navRef = useRef(null);

  // For mobile view detection
  const [isMobile, setIsMobile] = useState(window.innerWidth < 640);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const onDocClick = (e) => {
      if (!navRef.current?.contains(e.target)) {
        setMenuOpen(false);
        setMoreMenuOpen(false);
      }
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  // Debounce search
  useEffect(() => {
    if (!search) {
      setSearchResults([]);
      setSearchLoading(false);
      return;
    }
    setSearchLoading(true);
    const timer = setTimeout(async () => {
      try {
        const response = await axios.post("/product/search-products", {
          searchString: search,
        });
        setSearchResults(response?.data?.data || []);
      } catch (error) {
        setSearchResults([]);
      }
      setSearchLoading(false);
    }, DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [search, filterProducts]);
  const [dropdownPos, setDropdownPos] = useState({ top: 0, right: 0 });

  const menuButtonRef = useRef(null);

  useEffect(() => {
    if (moreMenuOpen && menuButtonRef.current) {
      const rect = menuButtonRef.current.getBoundingClientRect();
      setDropdownPos({
        top: rect.bottom + 4, // 4px gap
        right: window.innerWidth - rect.right,
      });
    }
  }, [moreMenuOpen]);
  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 w-full overflow-x-hidden pb-0 md:text-sm z-50 transition-all duration-800 ease-in-out ${
          isHome
            ? isScrolled
              ? "bg-white shadow-md"
              : "bg-transparent hover:bg-white hover:shadow-md"
            : "bg-white shadow-md"
        }`}
      >
        {isHome && config?.[0]?.topSliderEnabled && <Banner />}
        <div className="flex items-center justify-between py-4 gap-3 px-6">
          {/* Logo */}
          <a href="/" className="">
            <LazyImage
              src={
                isMobile
                  ? "https://res.cloudinary.com/daonfcqgj/image/upload/v1762771177/iljr51xivcbwwkgdwhis.png"
                  : config?.[0]?.logo
              }
              alt="Logo"
              className={
                isMobile
                  ? "h-20 w-auto sm:h-12 md:h-16"
                  : "h-[27.2rem] w-auto sm:h-[17rem] md:h-[20.4rem]" // 70% increase of original if original was h-16 (16*1.7 ≈ 27.2)
              }
              style={{ maxHeight: isMobile ? "80px" : "80px" }}
            />
          </a>

          {/* Search Bar */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex items-center flex-1 border-b border-gray-500/30 gap-2 h-[38px] sm:h-[42px] max-w-md bg-transparent rounded mx-2"
          >
            {/* ...Search Bar SVG and Input same as before... */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 30 30"
              fill="#6B7280"
              className="ml-1"
            >
              <path d="M13 3C7.489 3 3 7.489 3 13s4.489 10 10 10a9.95 9.95 0 0 0 6.322-2.264l5.971 5.971a1 1 0 1 0 1.414-1.414l-5.97-5.97A9.95 9.95 0 0 0 23 13c0-5.511-4.489-10-10-10m0 2c4.43 0 8 3.57 8 8s-3.57 8-8 8-8-3.57-8-8 3.57-8 8-8" />
            </svg>
            <input
              type="text"
              aria-label="Search products"
              placeholder="Find products"
              className="w-full h-full bg-transparent text-sm border-0 outline-none focus:outline-none focus:ring-0"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </form>

          {/* Right Section */}
          <div className="flex items-center gap-3 sm:gap-4 relative">
            {/* Login Button (unchanged) */}
            <button
              onClick={() => setShowAuthModal(true)}
              className="relative overflow-hidden flex-shrink-0 px-4 sm:px-6 py-2 text-sm font-medium border border-[#C21807] text-[#C21807] transition-colors duration-300 ease-in-out active:scale-95 group"
            >
              <span className="relative z-20 transition-colors duration-300 ease-in-out group-hover:text-white">
                Login
              </span>
              <span className="absolute inset-0 bg-[#C21807] -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-in-out z-10"></span>
              <span className="absolute inset-0 bg-transparent translate-x-0 group-hover:translate-x-full transition-transform duration-500 ease-in-out z-0"></span>
            </button>
            {/* Currency (visible on desktop) */}
            <Currency className="hidden sm:flex" />

            {/* Three-dot menu (More) */}
            <div className="relative hidden lg:block">
              <button
                ref={menuButtonRef}
                type="button"
                className="text-gray-700 hover:text-[#C21807] p-2 rounded-full focus:outline-none"
                onClick={() => setMoreMenuOpen((open) => !open)}
              >
                <FiMoreVertical size={26} />
              </button>
              {moreMenuOpen && (
                <div
                  className="fixed bg-white rounded shadow-lg border border-gray-200 min-w-[150px] z-[10000]"
                  style={{
                    top: dropdownPos.top,
                    right: dropdownPos.right,
                  }}
                >
                  {MENU_OPTIONS.map((option) => (
                    <Link
                      key={option.label}
                      to={option.link}
                      className="block px-6 py-3 text-gray-800 text-sm cursor-pointer hover:bg-[#C21807]/10 hover:text-[#C21807] transition-colors"
                      onClick={() => setMoreMenuOpen(false)}
                    >
                      {option.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
      {/* Search Results Dropdown same as before... */}
      {search && (
        <div className="absolute left-1/2 transform -translate-x-1/2 mt-1 w-[70%] max-w-2xl bg-white/90 backdrop-blur border border-gray-300 rounded shadow-lg max-h-96 overflow-y-auto z-50 top-28">
          {searchLoading && (
            <div className="p-4 text-gray-500 text-center text-sm">
              Searching...
            </div>
          )}
          {!searchLoading && searchResults.length === 0 && (
            <div className="p-4 text-gray-500 text-center">
              No results found
            </div>
          )}
          {searchResults.map((product) => (
            <Link
              to={`/product/${product._id}`}
              key={product._id}
              onClick={() => setSearch("")}
            >
              <div className="flex items-center gap-2 px-4 py-2 cursor-pointer hover:bg-blue-50">
                {product.images && product.images[0] && (
                  <LazyImage
                    src={product.images[0]}
                    alt={product.name}
                    className="w-8 h-8 rounded object-cover"
                  />
                )}
                <span className="text-gray-700 text-sm">{product.name}</span>
                <span className="text-gray-500 text-xs ml-auto">
                  ₹{product.finalPrice}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
};

export default MainNavbar;

import { useEffect, useState, useRef, useContext } from "react";
import { useAppConfig } from "../../context/AppConfigContext";
import { useCart } from "../../context/CartContext";
import { Link } from "react-router-dom";
import { BsCart3 } from "react-icons/bs";
import { FiLogOut, FiUser } from "react-icons/fi";
import axios from "../../utils/axiosConfig.js";
import { AuthContext } from "../../context/AuthContext";
import Banner from "../Banner2.jsx";
import { IoIosLogOut } from "react-icons/io";
import { PiUserLight } from "react-icons/pi";
import { PiShoppingCartSimpleLight } from "react-icons/pi";
import { CgMenuRightAlt } from "react-icons/cg";
import { GiBeachBag } from "react-icons/gi";
import { useLocation, useNavigate } from "react-router-dom";
import LazyImage from "../LazyImage.jsx";


const DEBOUNCE_MS = 1500;
const MOBILE_LOGO_URL = "https://res.cloudinary.com/daonfcqgj/image/upload/v1762771177/iljr51xivcbwwkgdwhis.png";

const MainAdminNavbar = ({ setShowCartSidebar, isScrolled, isHome }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { config } = useAppConfig();
  const { cart } = useCart();
  const { logoutUser } = useContext(AuthContext);

  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navRef = useRef(null);
  const menuOptions = [
    { value: "cart", label: "Cart" },
    { value: "profile", label: "Profile" },
    { value: "logout", label: "Logout" },
  ];
  const [selected, setSelected] = useState("cart");

  // Responsive: track if mobile
  const [isMobile, setIsMobile] = useState(window.innerWidth < 640);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    setCartCount(cart?.items?.length || 0);
  }, [cart]);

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
  }, [search]);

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

        <div className="flex items-center justify-between gap-3 px-6">
          {/* Responsive Logo */}
          <Link to="/" className="flex-shrink-0">
            <LazyImage
              src={
                isMobile
                  ? MOBILE_LOGO_URL
                  : (config?.[0]?.logo || "https://placehold.co/120x50?text=Logo")
              }
              alt="Logo"
              className={
                isMobile
                  ? "h-20 w-auto sm:h-12 md:h-16"
                  : "h-[22.2rem] w-auto sm:h-[12rem] md:h-[16.4rem]"
              }
              style={{ maxHeight: isMobile ? "80px" : "112px" }}
            />
          </Link>

          {/* Search Bar */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex items-center flex-1 border-b border-gray-500/30 gap-2 h-[38px] sm:h-[42px] max-w-md bg-transparent rounded mx-2"
          >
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

          {/* Right Section (desktop) */}
          <div className="hidden md:flex items-center gap-6">
            {/* Cart */}
            <button
              onClick={() => setShowCartSidebar(true)}
              className="relative text-gray-700 hover:text-gray-900"
            >
              <GiBeachBag size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-3 -right-3 bg-[#C21807] text-white text-xs px-1.5 py-0.5 rounded-full shadow font-bold min-w-[18px] text-center">
                  {cartCount}
                </span>
              )}
            </button>
            {/* Profile */}
            <Link
              to="/profile"
              className="text-gray-700 hover:text-gray-900 flex items-center"
            >
              <PiUserLight size={24} />
            </Link>
            {/* Logout */}
            <button
              onClick={logoutUser}
              className="text-gray-700 hover:text-red-600 flex items-center"
            >
              <IoIosLogOut size={24} />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden right-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              className="text-gray-700 hover:text-gray-900"
            >
              {mobileMenuOpen ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : (
                <CgMenuRightAlt size={28} />
              )}
            </button>
                        {mobileMenuOpen && (
              <div className="absolute top-full right-0 bg-white rounded-lg shadow-lg mt-2 w-48 z-50">
                {menuOptions.map((option, idx) => (
                  <button
                    key={option.value}
                    className={`block w-full text-left px-4 py-2 ${
                      selected === option.value
                        ? "text-[#c21807] font-bold"
                        : "text-gray-700"
                    } hover:bg-gray-300 transition-colors duration-200`}
                    onClick={() => setSelected(option.value)}
                    style={
                      selected === option.value ? { color: "#c21807" } : {}
                    }
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </nav>
      {/* Mobile menu dropdown */}
{mobileMenuOpen && (
  <div
    className="fixed left-1/2 transform -translate-x-1/2 bg-white shadow-lg w-10/12 max-w-xs z-[9999] border"
    style={{
      minWidth: "220px",
      top: isHome ? "9rem" : "5rem" // top-28 ≈ 7rem, top-20 ≈ 5rem
    }}
  >
    {menuOptions.map((option) => {
      const isProfileActive = option.value === "profile" && location.pathname === "/profile";
      const isActive = selected === option.value || isProfileActive;

      return (
        <button
          key={option.value}
          className={`block w-full text-left px-4 h-12 flex items-center transition-colors duration-150 ${
            isActive
              ? "bg-gray-200 font-bold"
              : "bg-white text-gray-700"
          } hover:bg-gray-200`}
          onClick={() => {
            setSelected(option.value);
            setMobileMenuOpen(false);

            if (option.value === "cart") {
              setShowCartSidebar(true);
            } else if (option.value === "profile") {
              console.log("Always welcome")
              navigate("/profile");
            } else if (option.value === "logout") {
              logoutUser();
            }
          }}
        >
          {option.label}
        </button>
      );
    })}
  </div>
)}



      {/* Search Results Dropdown */}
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

export default MainAdminNavbar;

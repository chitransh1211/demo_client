import React, { useState, useEffect, useContext } from "react";
import EditProfilePage from "./Profile";
import UserOrders from "./UserOrders";
import SavedAddresses from "./homepage/SavedAddresses";
import {
  FaUser,
  FaBoxOpen,
  FaHeart,
  FaMapMarkerAlt,
  FaCreditCard,
  FaBell,
  FaQuestionCircle,
  FaSignOutAlt,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { AuthContext } from "../context/AuthContext";
const ProfileAndOrders = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
    const { logoutUser } = useContext(AuthContext);

  const menuItems = [
    { key: "profile", label: "Profile Settings", icon: <FaUser /> },
    { key: "orders", label: "My Orders", icon: <FaBoxOpen /> },
    { key: "addresses", label: "Addresses", icon: <FaMapMarkerAlt /> },
    { key: "wishlist", label: "Wishlist", icon: <FaHeart /> },
    { key: "payments", label: "Payment Methods", icon: <FaCreditCard /> },
    { key: "notifications", label: "Notifications", icon: <FaBell /> },
    { key: "help", label: "Help & Support", icon: <FaQuestionCircle /> },
  ];

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleMenuClick = (key) => {
    setActiveTab(key);
    if (isMobile) setIsMenuOpen(false);
  };

  return (
  <div className="h-screen bg-gray-50 mt-20 flex justify-center p-2 md:p-8 overflow-hidden">
    <div className="w-full max-w-6xl bg-white rounded-xl shadow-md border border-gray-100 flex flex-col md:flex-row relative overflow-hidden">

      {/* --- Mobile Header --- */}
      {isMobile && (
        <div className="flex justify-between items-center p-4 border-b border-gray-200 bg-white sticky top-0 z-30">
          <h2 className="text-lg font-semibold text-[#C21807]">My Account</h2>
          <button
            onClick={() => setIsMenuOpen(true)}
            className="p-2 rounded-md bg-gray-100 text-[#C21807] hover:bg-gray-200 transition"
          >
            <FaBars size={18} />
          </button>
        </div>
      )}

      {/* --- Sidebar (Desktop + Drawer for Mobile) --- */}
      <div
        className={`${
          isMobile
            ? `fixed top-0 left-0 h-full w-64 sm:w-72 bg-gray-50 border-r border-gray-200 z-40 transform transition-transform duration-300 ease-in-out ${
                isMenuOpen ? "translate-x-0" : "-translate-x-full"
              }`
            : "h-full w-[280px] bg-gray-50 border-r border-gray-200 overflow-y-auto flex-shrink-0"
        }`}
      >
        {/* Close button (mobile only) */}
        {isMobile && (
          <div className="flex justify-between items-center p-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-[#C21807]">Menu</h2>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="p-2 rounded-md bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
            >
              <FaTimes size={16} />
            </button>
          </div>
        )}

        {/* Menu List */}
        <div className="p-4 sm:p-6 overflow-y-auto h-[calc(100%-60px)] md:h-full">
          <ul className="flex flex-col space-y-2">
            {menuItems.map((item) => (
              <li key={item.key}>
                <button
                  onClick={() => handleMenuClick(item.key)}
                  className={`flex items-center gap-3 w-full py-2.5 px-3 rounded-lg text-left font-medium transition-all ${
                    activeTab === item.key
                      ? "bg-[#C21807] text-white shadow-sm"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <span className="text-base flex-shrink-0">{item.icon}</span>
                  <span className="text-sm sm:text-base leading-tight">
                    {item.label}
                  </span>
                </button>
              </li>
            ))}

            {/* Logout */}
            <li className="pt-4 border-t border-gray-200">
              <button
                onClick={logoutUser}
                className="flex items-center gap-3 w-full py-2.5 px-3 text-left font-medium text-red-600 hover:bg-red-50 rounded-lg transition-all"
              >
                <FaSignOutAlt className="text-base flex-shrink-0" />
                <span className="text-sm sm:text-base leading-tight">
                  Logout
                </span>
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* --- Overlay (for mobile when drawer open) --- */}
      {isMobile && isMenuOpen && (
        <div
          onClick={() => setIsMenuOpen(false)}
          className="fixed inset-0 bg-black bg-opacity-30 z-30 backdrop-blur-sm transition-opacity"
        ></div>
      )}

      {/* --- Content Area --- */}
      <div className="flex-1 p-5 sm:p-6 md:p-8 overflow-y-auto h-full hide-scrollbar">
        {activeTab === "profile" && <EditProfilePage />}
        {activeTab === "orders" && <UserOrders />}
        {activeTab === "addresses" && (
          <div className="text-gray-600">
            <SavedAddresses />
          </div>
        )}
        {activeTab === "wishlist" && (
          <div className="text-gray-600">
            💖 Your saved products will appear here.
          </div>
        )}
        {activeTab === "payments" && (
          <div className="text-gray-600">
            💳 Manage your saved cards and UPI accounts here.
          </div>
        )}
        {activeTab === "notifications" && (
          <div className="text-gray-600">
            🔔 You’ll see order and offer updates here.
          </div>
        )}
        {activeTab === "help" && (
          <div className="text-gray-600">
            ❓ Need help? Contact support or browse FAQs.
          </div>
        )}
      </div>
    </div>
  </div>
);

};

export default ProfileAndOrders;

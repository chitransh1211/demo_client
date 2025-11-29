import React, { useContext, useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";

import MainAdminNavbar from "./ecommerceComponents/homepage/MainAdminNavbar.jsx";
import MainNavbar from "./ecommerceComponents/homepage/MainNavbar.jsx";
import CartSidebar from "./ecommerceComponents/cart/cart";
import Footer from "./ecommerceComponents/homepage/Footer";
import AuthModal from "./auth/AuthModal";
import { AuthContext } from "./context/AuthContext";
import { useCart } from "./context/CartContext";
import Banner from "./ecommerceComponents/Banner2.jsx";
import { useAppConfig } from "./context/AppConfigContext.jsx";

const Layout = () => {
  const { user } = useContext(AuthContext);
  const { config } = useAppConfig();
  const { showCartSidebar, setShowCartSidebar, getCartByUserId } = useCart();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authModalShownOnce, setAuthModalShownOnce] = useState(false);

  const location = useLocation();
  const isHome = location.pathname === "/";

  const [isScrolled, setIsScrolled] = useState(false);

  const userId = user?._id;

  useEffect(() => {
    if (userId) {
      getCartByUserId(userId);
    }
  }, [userId]);

  useEffect(() => {
    let timeout;
    if (!user && !showAuthModal && !authModalShownOnce) {
      timeout = setTimeout(() => {
        setShowAuthModal(true);
        setAuthModalShownOnce(true);
      }, 3000);
    }
    return () => clearTimeout(timeout);
  }, [user, showAuthModal, authModalShownOnce]);

  // Track scroll
  useEffect(() => {
    console.log("Does it get here");
    const handleScroll = () => {
      console.log("Does it get here 2");
      console.log(window.scrollY);
      setIsScrolled(window.scrollY > 250);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Dynamic favicon logic added here
useEffect(() => {
  if (config?.[0]?.favicon) {
    let faviconTag = document.querySelector("link[rel='icon']");
    if (!faviconTag) {
      faviconTag = document.createElement("link");
      faviconTag.rel = "icon";
      faviconTag.type = "image/png";
      faviconTag.sizes = "128x128";
      document.head.appendChild(faviconTag);
    }
    faviconTag.href = config[0].favicon;
  }
}, [config]);

  return (
    <>
      <div id="top-navbar"></div>
      <div
        className={`
      ${
        isHome && !isScrolled
          ? "sticky top-0 left-0 w-full z-50 bg-transparent"
          : "sticky top-0 z-50 bg-white shadow-md"
      }
    `}
      >
        {user ? (
          <MainAdminNavbar
            setShowCartSidebar={setShowCartSidebar}
            isScrolled={isScrolled}
            isHome={isHome}
          />
        ) : (
          <MainNavbar
            setShowAuthModal={setShowAuthModal}
            showAuthModal={showAuthModal}
            isScrolled={isScrolled}
            isHome={isHome}
          />
        )}
      </div>

      <main>
        <Outlet context={{ setShowAuthModal }} />
      </main>

      <Footer />

      {showCartSidebar && (
        <CartSidebar
          onClose={() => setShowCartSidebar(false)}
          isOpen={showCartSidebar}
        />
      )}

      {showAuthModal && !user && (
        <AuthModal
          showAuthModal={showAuthModal}
          setShowAuthModal={setShowAuthModal}
        />
      )}
    </>
  );
};

export default Layout;

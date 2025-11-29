import React, { useContext, useEffect } from "react";
import Banner from "./Banner";
import ProductGrid from "./product/ProductList";
import CartSidebar from "../cart/cart";
import { AuthContext } from "../../context/AuthContext";
import AllProductsList from "./product/AllProductsList";
import { useCart } from "../../context/CartContext";
import MediaShowcase from "./MediaSection";
import { useOutletContext } from "react-router-dom";
import MarqueeSlider from "../MarqueeSlider";
import Reveal from "../Reveal";
import CategorySlider from "../CategorySlider";
import HomepageCarousel from "./HomepageSections";
import HomepageIcons from "./Homepageicons";
import TestimonialsAndReels from "./TestimonialsAndReels";
import { useAppConfig } from "../../context/AppConfigContext";

const Index = ({ onCartIconClick }) => {
  const { user } = useContext(AuthContext);
  const { setShowCartSidebar, showCartSidebar } = useCart();
  const { setShowAuthModal } = useOutletContext();

  // 🧠 Fetch the app config
  const { config } = useAppConfig();
  const appConfig = config?.[0] || {};

  useEffect(() => {
    if (typeof onCartIconClick === "function") {
      onCartIconClick(() => setShowCartSidebar(true));
    }
  }, [onCartIconClick, setShowCartSidebar]);

  return (
    <div className="overflow-y-hidden overflow-x-hidden">
      {/* ✅ Render Banner only if topSliderEnabled */}
      <div id="modal-root"></div>
      {appConfig.bannerEnabled !== false && <Banner />}

      {/* ✅ Marquee Section (can have 1 or 2 marquees based on config) */}
      {(appConfig.marquee1Enabled || appConfig.marquee2Enabled) && <MarqueeSlider />}

      {/* ✅ Product grid */}
      {appConfig.productGridEnabled !== false && (
        <Reveal direction="right">
          <ProductGrid setShowAuthModal={setShowAuthModal} />
        </Reveal>
      )}

      {/* ✅ Category slider */}
      {appConfig.categorySliderEnabled && (
        <Reveal direction="left">
          <CategorySlider />
        </Reveal>
      )}

      {/* ✅ All Products */}
      {appConfig.allProductsListEnabled !== false && (
        <Reveal direction="right">
          <AllProductsList setShowAuthModal={setShowAuthModal} />
        </Reveal>
      )}

      {/* ✅ Homepage carousel */}
      {appConfig.homepageSectionsEnabled && (
        <Reveal direction="left">
          <HomepageCarousel />
        </Reveal>
      )}

      {/* ✅ Icons (commented out earlier) */}
      {appConfig.homepageIconsEnabled && (
        <Reveal direction="right">
          <HomepageIcons />
        </Reveal>
      )}

      {/* ✅ Testimonials & Reels */}
      {(appConfig.testimonialsEnabled || appConfig.reelsEnabled) && (
        <Reveal direction="left">
          <TestimonialsAndReels />
        </Reveal>
      )}

      {/* ✅ Media showcase */}
      {appConfig.mediaShowcaseEnabled && (
        <Reveal direction="right">
          <MediaShowcase />
        </Reveal>
      )}

      {/* ✅ Cart sidebar */}
      {showCartSidebar && (
        <CartSidebar onClose={() => setShowCartSidebar(false)} />
      )}
    </div>
  );
};

export default Index;

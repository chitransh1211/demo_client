import React from "react";
import MainAdminNavbar from "./MainAdminNavbar";
import MainNavbar from "./MainNavbar";
import Banner from "./Banner";
import ProductGrid from "./product/ProductList";
import CartSidebar from "../cart/cart";
import CartPage from "../cart/cartPage";
import { useAppConfig } from "../../context/AppConfigContext";
import { FaShoppingBag } from "react-icons/fa";

function Navbar() {
    const {config} = useAppConfig()
  return (
    <>
    <div  className="bg-[#000000]">
      <div className="max-w-screen-xl mx-auto px-4 py-3 items-center justify-between text-white sm:flex md:px-8">
        <div className="flex gap-x-4">
          <div className="w-10 h-10 flex-none rounded-lg bg-[#001427] flex items-center justify-center">
            <FaShoppingBag />
          </div>
          <p className="py-2 font-medium">
            {config?.miniNavContent.text || "Something"}
          </p>
        </div>
        <a
          href='#allProducts'
          className="inline-block px-4 py-2 text-black backdrop-blur-sm border border-black hover:shadow-[0px_0px_4px_4px_rgba(0,0,0,0.1)] bg-white text-sm transition duration-200"
        >
          Shop Now!
        </a>
        
      </div>
    </div>

    </>
  );
}

export default Navbar;

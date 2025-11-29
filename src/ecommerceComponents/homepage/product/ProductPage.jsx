import React, { useEffect, useState, useContext } from "react";
import { useParams, useOutletContext, useNavigate } from "react-router-dom";
import { useProductContext } from "../../../context/ProductContext";
import { AuthContext } from "../../../context/AuthContext";
import { useCart } from "../../../context/CartContext";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { TbTruckDelivery } from "react-icons/tb";
import { FaWhatsapp } from "react-icons/fa";
import Rating from "./Rating";
import IconList from "../../IconList";
import Loading from "../../Loading";
import CartLoader from "../../CartLoader";
import ProductDetailsSection from "./ProductDetailsSection";
import SuggestedProducts from "./SuggestedProducts";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaRecycle } from "react-icons/fa";
const BookmarkTile = ({ title }) => {
  if (!title) return null;

  return (
    <div className="relative bg-[#fca62e] text-black px-2.5 py-1.5 w-44 text-center shadow-md font-[cursive]">
      <h3 className="text-base italic font-semibold leading-tight">{title}</h3>
    </div>
  );
};

const SkinTypeInfo = ({ skinType, skinTypeMedia, tags = [] }) => {
  const limitedTags = tags.slice(0, 7); // Limit tags count

  if (!skinType) return null;

  return (
    <section className="mt-1">
      <div className="flex items-center justify-center gap-6 mb-4">
        {/* Skin type media */}
        {skinTypeMedia && (
          <div className="w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0">
            <img
              src={skinTypeMedia}
              alt={`${skinType} Skin Media`}
              className="w-full h-full object-contain rounded-md"
            />
          </div>
        )}

        {/* Skin type text */}
        <h3 className="text-xl font-semibold text-gray-900">
          For {skinType}
        </h3>
      </div>

      {/* Tags below */}
      <div className="flex flex-wrap justify-center gap-3">
        {limitedTags.map((tag, idx) => (
          <span
            key={idx}
            className="text-gray-600 text-sm border border-gray-300 rounded px-3 py-1 cursor-default select-none"
          >
            {tag}
          </span>
        ))}
      </div>
    </section>
  );
};



const ProductPage = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const { fetchProductById, fetchProductByIds } = useProductContext();
  const [product, setProduct] = useState(null);
  const [prodLoading, setProdLoading] = useState(true);
  const [mainImage, setMainImage] = useState("");
  const [imageTransition, setImageTransition] = useState(false);
  const { setShowAuthModal } = useOutletContext();
  const { createOrUpdateCart, setShowCartSidebar, loading } = useCart();
  const [suggestedProducts, setSuggestedProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState("");
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState(null);

  // Fetch product
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setProdLoading(true);
        if (productId) {
          const response = await fetchProductById(productId);
          setProduct(response.data);
        }
      } catch (error) {
        console.error("Failed to fetch product", error);
      } finally {
        setProdLoading(false);
      }
    };
    fetchProduct();
  }, [productId, fetchProductById]);

  // Fetch suggested products
  useEffect(() => {
    const fetchSuggested = async () => {
      if (product?.suggestedProducts?.length > 0) {
        try {
          const ids = product?.suggestedProducts;
          const fetchedProducts = await fetchProductByIds(ids);
          setSuggestedProducts(fetchedProducts.data);
        } catch (error) {
          console.error("Failed to fetch suggested products", error);
          setSuggestedProducts([]);
        }
      } else {
        setSuggestedProducts([]);
      }
    };
    fetchSuggested();
  }, [product, fetchProductByIds]);

  // Handle main image and transition
  useEffect(() => {
    if (product?.images?.length > 0) {
      setMainImage(product.images[0]);
    }
  }, [product]);

  const handleImageClick = (img) => {
    if (img !== mainImage) {
      setImageTransition(true);
      setTimeout(() => {
        setMainImage(img);
        setImageTransition(false);
      }, 200);
    }
  };

  const gridSettings = {
    dots: false,
    infinite: false,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    nextArrow: <IoIosArrowForward className="text-gray-700" />,
    prevArrow: <IoIosArrowBack className="text-gray-700" />,
  };

  if (prodLoading) return <Loading title="Loading Your Favorite Product" />;
  if (loading) return <CartLoader title="Adding Product to Your Cart" />;
  if (!product)
    return (
      <div className="flex justify-center items-center h-[80vh] text-gray-600">
        Product not found.
      </div>
    );
  const handleCheckServiceability = async () => {
    if (!pincode || pincode.length !== 6) {
      setResult({ success: false, message: "Enter a valid 6-digit pincode." });
      return;
    }

    setChecking(true);
    setResult(null);

    try {
      const params = new URLSearchParams({
        pickup_postcode: "452010",
        delivery_postcode: pincode,
        cod: "1",
        weight: "2",
      });

      const response = await fetch(
        `https://apiv2.shiprocket.in/v1/external/courier/serviceability/?${params.toString()}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${SHIPROCKET_TOKEN}`,
          },
        }
      );

      const data = await response.json();
      console.log("Serviceability:", data);

      if (
        data.status === 200 &&
        data.data?.available_courier_companies?.length
      ) {
        setResult({
          success: true,
          message: "✅ Delivery is available to your pincode!",
        });
      } else {
        setResult({
          success: false,
          message: "❌ Sorry, service not available for this area.",
        });
      }
    } catch (error) {
      console.error("Error checking serviceability:", error);
      setResult({
        success: false,
        message: "Error while checking serviceability. Try again later.",
      });
    } finally {
      setChecking(false);
    }
  };
  return (
    <>
      {/* ----------------------------- MAIN PRODUCT SECTION ----------------------------- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 mt-24 bg-[#FFFFFF]">
        {/* LEFT COLUMN - Product Images */}
        <div className="flex flex-col gap-4">
          <div
            className={`w-full relative overflow-hidden shadow-sm rounded-md ${
              imageTransition ? "opacity-50 scale-95" : "opacity-100 scale-100"
            } transition-all duration-300 ease-in-out
  aspect-[3/4] sm:aspect-[4/5] md:aspect-[5/6] lg:h-[650px]`}
          >
            <div className="absolute top-4 left-4 right-4 flex justify-between items-start z-10">
              {/* LEFT BADGES */}
              <div className="flex flex-col gap-2">
                {product?.isFeatured && (
                  <span className="bg-[#C21708] text-white text-xs md:text-sm font-semibold px-3 py-1 shadow">
                    Featured
                  </span>
                )}

                <span
                  className={`text-white text-xs md:text-sm font-semibold px-3 py-1 shadow ${
                    product?.isActive ? "bg-[#C21708]" : "bg-gray-400"
                  }`}
                >
                  {product?.isActive ? "In Stock" : "Coming Soon"}
                </span>
              </div>

              {/* RIGHT BADGES */}
              <div className="flex flex-col gap-2 items-end">
                <span className="bg-[#C21708] text-white text-xs md:text-sm font-semibold px-3 py-1 flex items-center gap-1 shadow">
                  <TbTruckDelivery className="text-white text-lg" />
                  Free Delivery above ₹500
                </span>

                <a
                  href={`https://wa.me/<YOUR_PHONE_NUMBER>?text=Hello, I would like to enquire about ${encodeURIComponent(
                    product?.name || ""
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#C21708] text-white text-xs md:text-sm font-semibold px-3 py-1 flex items-center gap-1 shadow hover:opacity-90 transition"
                >
                  <FaWhatsapp className="text-white text-lg" />
                  Corporate Bookings
                </a>
              </div>
            </div>

            <img
              src={mainImage}
              alt={product?.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Thumbnails */}
          <div className="flex gap-3 overflow-x-auto scrollbar-hide">
            {product?.images?.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`Thumbnail ${idx}`}
                onClick={() => handleImageClick(img)}
                className={`w-20 h-20 object-cover cursor-pointer border-2 transition-transform ${
                  mainImage === img
                    ? "border-[#4c1d95] scale-105"
                    : "border-gray-200 hover:border-[#4c1d95]"
                }`}
              />
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN - Product Info */}
        <div className="flex flex-col gap-6">
          <h1 className="text-3xl font-bold text-gray-900">{product?.name}</h1>
          <Rating productId={product._id}/>

          {/* Price Section */}
          <div className="flex items-center gap-4">
            <span className="text-3xl text-[#043927] font-semibold">
              ₹{product?.finalPrice.toFixed(0)}
            </span>
            {product?.discount > 0 && (
              <>
                <span className="line-through text-gray-400 text-lg">
                  ₹{product?.price.toFixed(2)}
                </span>
                <span className="text-sm text-white bg-[#fca62e] px-2 py-1">
                  Save {product?.discount}%
                </span>
              </>
            )}
          </div>

          {/* Additional Info Section */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-2 text-lg">
              Key Highlights
            </h3>
            {product?.additionalInfo?.length > 4 ? (
              <Slider {...gridSettings}>
                {[...Array(Math.ceil(product.additionalInfo.length / 4))].map(
                  (_, slideIdx) => {
                    const startIdx = slideIdx * 4;
                    const slideItems = product.additionalInfo.slice(
                      startIdx,
                      startIdx + 4
                    );
                    return (
                      <div
                        key={slideIdx}
                        className="grid grid-cols-2 gap-4 p-2 text-sm"
                      >
                        {slideItems.map((desc, i) => (
                          <div
                            key={i}
                            className="border p-3 bg-gray-50 hover:bg-gray-100 transition"
                          >
                            <p className="font-semibold text-gray-800">
                              {desc.title}
                            </p>
                            <p className="text-gray-600">{desc.description}</p>
                          </div>
                        ))}
                      </div>
                    );
                  }
                )}
              </Slider>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                {product?.additionalInfo.map((desc, i) => (
                  <div
                    key={i}
                    className="border p-3 bg-gray-50 hover:bg-gray-100 transition text-sm"
                  >
                    <p className="font-semibold text-gray-800">{desc.title}</p>
                    <p className="text-gray-600">{desc.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
          {/* Icons and Add to Cart */}
          <IconList />
          <SkinTypeInfo
            skinType={product.skinType}
            skinTypeDescription={product.skinTypeDescription}
            skinTypeMedia={product.skinTypeMedia}
            tags={product.tags}
          />

          {/* Quantity Selector */}
          <div className="flex flex-col gap-6 mt-4">
            {/* 🧮 Quantity Selector */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                className="w-9 h-9 border border-gray-300 hover:bg-gray-100 flex items-center justify-center text-lg font-bold text-gray-700 transition"
              >
                –
              </button>

              <input
                type="text"
                readOnly
                value={quantity}
                className="w-14 text-center bg-gray-100 py-2 text-gray-800 font-semibold border border-gray-200"
              />

              <button
                onClick={() => setQuantity((prev) => prev + 1)}
                className="w-9 h-9 border border-gray-300 hover:bg-gray-100 flex items-center justify-center text-lg font-bold text-gray-700 transition"
              >
                +
              </button>
            </div>

            {/* 🚚 Pincode Checker */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-700">
                Check Delivery Availability
              </label>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Enter 6-digit pincode"
                  className="border border-gray-300 px-3 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-black"
                />
                <button
                  onClick={handleCheckServiceability}
                  disabled={true}
                  className="bg-black text-white px-5 py-2 text-sm hover:bg-gray-800 transition disabled:opacity-50"
                >
                  {checking ? "Checking..." : "Check"}
                </button>
              </div>

              {result && (
                <p
                  className={`text-sm ${
                    result.success ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {result.message}
                </p>
              )}
            </div>
          </div>

          <button
            disabled={!product?.isActive || product?.stock === 0}
            onClick={() => {
              if (!user) {
                setShowAuthModal(true);
                return;
              }
              createOrUpdateCart(user._id, [
                { productId: product?._id, quantity },
              ])
                .then(() => setShowCartSidebar(true))
                .catch((err) => console.error("Failed to update cart", err));
            }}
            className={`mt-4 w-full py-3 font-semibold transition-all duration-150 text-white ${
              !product?.isActive || product?.stock === 0
                ? "bg-gray-300 cursor-not-allowed"
                : "bg-[#000000] hover:opacity-70"
            }`}
          >
            ADD TO CART
          </button>
        </div>
      </div>

      {/* ----------------------------- DETAILS SECTION ----------------------------- */}
      <ProductDetailsSection product={product} />

      {/* ----------------------------- SUGGESTED PRODUCTS ----------------------------- */}
      <SuggestedProducts
        suggestedProducts={suggestedProducts}
        product={product}
        createOrUpdateCart={createOrUpdateCart}
        setShowAuthModal={setShowAuthModal}
      />
    </>
  );
};

export default ProductPage;

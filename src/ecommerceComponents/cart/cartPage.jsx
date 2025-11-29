import React, { useContext, useState, useEffect } from "react";
import { useCart } from "../../context/CartContext";
import { AuthContext } from "../../context/AuthContext";
import { useCoupon } from "../../context/CouponContext";
import axios from "../../utils/axiosConfig.js";
import { useNavigate } from "react-router-dom";
import {
  FaChevronLeft,
  FaChevronRight,
  FaMapMarkerAlt,
  FaClipboardList,
  FaCheckCircle,
} from "react-icons/fa";
import { useMemo } from "react";
import CartLoader from "../CartLoader.jsx";
import CouponBox from "../CouponBox.jsx";
import {
  FaTruck,
  FaGift,
  FaRedoAlt,
  FaMoneyBillWave,
  FaCreditCard,
  FaUniversity,
  FaRegStickyNote,
} from "react-icons/fa";
import { FaGooglePay } from "react-icons/fa6";
import { SiPhonepe, SiPaytm, SiAmazonpay } from "react-icons/si";
import { motion, AnimatePresence } from "framer-motion";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// -----------------------------
// Utility to load external script dynamically
// -----------------------------
const loadScript = (src) => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const initialAddress = {
  label: "",
  street: "",
  city: "",
  state: "",
  country: "India",
  pincode: "",
  phone: "",
};

// -----------------------------
// Stepper Component
// -----------------------------
function Stepper({ step, setStep, user, cart }) {
  const steps = [
    { key: 1, label: "Address", icon: <FaMapMarkerAlt /> },
    { key: 2, label: "Review & Pay", icon: <FaClipboardList /> },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto mb-6 mt-24">
      <div className="relative">
        {/* line */}
        <div className="absolute top-1/2 left-0 right-0 h-1 -translate-y-1/2" />
        <div className="relative z-10 grid grid-cols-2 gap-4">
          {steps.map((s, i) => {
            const isActive = step === s.key;
            const isDone = step > s.key;
            return (
              <button
                key={s.key}
                disabled={cart?.items?.length === 0 || !user?.address?.length}
                onClick={() => setStep(s.key)}
                className={`group flex items-center gap-3 md:gap-4 justify-center py-3 px-3 transition-all border backdrop-blur
    ${
      isActive
        ? "bg-[#FFFFFF] text-[#000000] shadow-lg"
        : isDone
        ? "bg-[#000000] text-white"
        : "bg-white text-[#000000]"
    }
  `}
              >
                <span
                  className={`flex items-center justify-center w-8 h-8 text-sm rounded-full
      ${
        isDone
          ? "bg-white text-[#000000]"
          : isActive
          ? "bg-white text-[#000000] border border-[#000000]"
          : "bg-[#000000] text-white"
      }`}
                >
                  {isDone ? <FaCheckCircle /> : s.icon}
                </span>
                <span
                  className={`text-sm md:text-base font-semibold
      ${isActive ? "text-[#000000]" : isDone ? "text-white" : "text-[#000000]"}
    `}
                >
                  {s.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// -----------------------------
// Address Card List Step
// -----------------------------
function AddressStep({
  user,
  selectedAddressIdx,
  onSelectAddress,
  onOpenModal,
}) {
  return (
    <div className="space-y-5 text-gray-900">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h4 className="text-lg font-semibold tracking-wide text-black">
          Your Addresses
        </h4>
        <button
          onClick={onOpenModal}
          className="flex items-center justify-center px-5 py-2 bg-black text-white text-sm font-medium 
                     rounded-md shadow-md hover:bg-[#C21807] hover:shadow-lg transition-all duration-200"
        >
          + Add New Address
        </button>
      </div>

      {/* Address List */}
      {user?.address?.length ? (
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {user.address.map((addr, i) => (
            <li
              key={i}
              onClick={() => onSelectAddress(i)}
              className={`relative border p-4 rounded-lg cursor-pointer transition-all duration-200 
                          bg-white hover:shadow-md hover:border-[#C21807]/50 
                          ${
                            selectedAddressIdx === i
                              ? "border-2 border-[#C21807] ring-2 ring-[#C21807]/40"
                              : "border-gray-300"
                          }`}
            >
              <div className="flex items-center justify-between mb-2">
                <p className="font-semibold text-black">{addr.label}</p>
                {selectedAddressIdx === i && (
                  <span className="text-[11px] px-2 py-0.5 rounded-sm bg-[#C21807] text-white font-semibold">
                    Selected
                  </span>
                )}
              </div>
              <div className="text-sm text-gray-700 space-y-1">
                <p>{addr.street}</p>
                <p>
                  {addr.city}, {addr.state} - {addr.pincode}
                </p>
                <p>{addr.country}</p>
                <p className="text-xs text-gray-500 mt-1">
                  Phone: {addr.phone}
                </p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="p-6 border border-dashed border-gray-300 bg-white/80 text-gray-600 text-sm rounded-md">
          You don’t have any saved addresses yet. Add one or continue without
          selecting an address.
        </div>
      )}
    </div>
  );
}

/**
 * ReviewStep
 * - Styling only changed (colors/responsive/z-index). Logic preserved.
 * - Uses #000000 for primary elements, #C21807 for outlines/highlights.
 */
function ReviewStep({
  cartItems,
  cartItemDetails,
  subtotal,
  comboTotalDiscount,
  deliveryCharge,
  couponInput,
  setCouponInput,
  couponError,
  openCoupons,
  setOpenCoupons,
  availableCoupons,
  selectedCoupon,
  handleSelectCoupon,
  handleSubmitCoupon,
  handleQuantityChange,
  paymentMethod,
  setPaymentMethod,
  grandTotal,
  isGift,
  setIsGift,
  isSubscribed,
  setIsSubscribed,
  orderNotes,
  setOrderNotes,
  handlePlaceOrder,
}) {
  const [confirmAction, setConfirmAction] = useState(null);
  const [couponDropdownOpen, setCouponDropdownOpen] = useState(false);
  const [couponModal, setCouponModal] = useState(null);

  // coupon discount calculation (same logic as parent)
  const couponDiscount = useMemo(() => {
    if (!selectedCoupon) return 0;
    const totalForCoupon = subtotal + comboTotalDiscount;
    let disc = 0;
    if (selectedCoupon.discountType === "percentage") {
      disc = Math.round((totalForCoupon * selectedCoupon.discountValue) / 100);
    } else if (selectedCoupon.discountType === "fixed") {
      disc = selectedCoupon.discountValue;
    }
    return Math.min(disc, Math.max(0, totalForCoupon));
  }, [selectedCoupon, subtotal, comboTotalDiscount]);

  const codCharge = paymentMethod === "COD" ? 50 : 0;
  const giftCost = isGift ? 30 : 0;

  const subtotalVisible = subtotal + comboTotalDiscount;
  const beforeCoupon = subtotalVisible + deliveryCharge + codCharge + giftCost;
  const displayGrandTotal = Math.max(0, beforeCoupon - couponDiscount);

  const filteredCoupons = useMemo(() => {
    const q = (couponInput || "").trim().toLowerCase();
    if (!q) return availableCoupons || [];
    return (availableCoupons || []).filter((c) => {
      const code = (c.code || "").toLowerCase();
      const title = (c.title || "").toLowerCase();
      return code.includes(q) || title.includes(q);
    });
  }, [couponInput, availableCoupons]);

  const toggleGift = () => setIsGift((prev) => !prev);
  const toggleSubscribe = () => setIsSubscribed((prev) => !prev);

  const cancelConfirmToggle = () => setConfirmAction(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[calc(100vh-6rem)]">
      {/* -------------------- Items column -------------------- */};
      <div className="md:fixed top-24 left-0 md:w-[60%] w-full max-h-[calc(100vh-6rem)] overflow-y-hidden pr-1 md:pr-2 bg-white z-10">
        {cartItems.length === 0 ? (
          <p className="text-center text-gray-600 py-8">Your cart is empty</p>
        ) : (
          <>
            {/* --- Desktop View --- */}
            <div className="hidden md:block">
              {cartItemDetails.map((item) => (
                <div
                  key={item.productId}
                  className={`relative p-3 sm:p-4 h-full flex gap-3 sm:gap-4 items-center border bg-white/90 backdrop-blur shadow-sm mb-2 rounded-none ${
                    item.isCombo
                      ? "border-[#E5B9A8] ring-1 ring-[#E5B9A8]"
                      : "border-gray-200"
                  }`}
                >
                  {item.isCombo && (
                    <div className="absolute -top-2 left-3 bg-[#E5B9A8] text-[#000000] text-xs px-2 py-0.5 font-semibold rounded">
                      Combo
                    </div>
                  )}

                  <a href={`/product/${item.product._id}`}>
                    <img
                      src={
                        item.product.images?.[0] ??
                        "https://via.placeholder.com/100x100?text=No+Image"
                      }
                      alt={item.product.name}
                      className="w-20 h-20 sm:w-24 sm:h-24 object-cover border border-gray-100 rounded"
                    />
                  </a>

                  <div className="flex-grow min-w-0">
                    <a href={`/product/${item.product._id}`}>
                      <h4 className="text-sm sm:text-base font-semibold truncate flex items-center gap-2">
                        {item.product.name}
                        {item.isCombo && (
                          <span className="text-[10px] sm:text-[11px] text-[#000000] bg-[#E5B9A8] px-2 py-0.5 font-bold rounded">
                            10% Off
                          </span>
                        )}
                      </h4>
                    </a>

                    <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                      <FaTruck /> In stock
                    </p>
                  </div>

                  <div className="text-right min-w-[90px] sm:min-w-[120px]">
                    <div className="flex flex-col items-end text-sm">
                      {item.isCombo ? (
                        <div>
                          <span className="line-through text-gray-400 text-xs mr-1">
                            ₹{item.basePrice.toFixed(2)}
                          </span>
                          <span className="text-[#000000] font-bold">
                            ₹{item.discountedPrice.toFixed(2)}
                          </span>
                        </div>
                      ) : (
                        <span className="text-[#000000] font-bold">
                          ₹{item.basePrice.toFixed(2)}
                        </span>
                      )}
                    </div>

                    <div className="mt-2 flex items-center justify-end border overflow-hidden bg-white rounded">
                      <button
                        onClick={() => handleQuantityChange(item.productId, -1)}
                        className="px-2 sm:px-3 py-1 bg-gray-100 hover:bg-gray-200 text-lg font-bold"
                      >
                        –
                      </button>
                      <div className="px-3 sm:px-4 py-1 text-center select-none min-w-[36px] sm:min-w-[40px]">
                        {item.quantity}
                      </div>
                      <button
                        onClick={() => handleQuantityChange(item.productId, +1)}
                        className="px-2 sm:px-3 py-1 bg-gray-100 hover:bg-gray-200 text-lg font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* --- Mobile/Tablet Slider --- */}
            <div className="block md:hidden px-2">
              <div className="flex justify-center items-center gap-2 text-xs text-gray-600 mb-2">
                <span className="text-[#000000] font-medium flex items-center gap-1">
                  <FaChevronLeft className="text-gray-500 text-[10px]" />
                  Swipe left to view more products
                </span>
              </div>
              <Slider
                dots={true}
                arrows={true}
                infinite={false}
                speed={500}
                slidesToShow={1}
                slidesToScroll={1}
                nextArrow={
                  <div className="absolute right-2 top-1/2 -translate-y-1/2 z-10 cursor-pointer bg-black/60 hover:bg-black text-white p-2 rounded-full shadow-md">
                    <FaChevronRight size={14} />
                  </div>
                }
                prevArrow={
                  <div className="absolute left-2 top-1/2 -translate-y-1/2 z-10 cursor-pointer bg-black/60 hover:bg-black text-white p-2 rounded-full shadow-md">
                    <FaChevronLeft size={14} />
                  </div>
                }
              >
                {cartItemDetails.map((item) => (
                  <div key={item.productId} className="p-2">
                    <div
                      className={`relative border bg-white/90 backdrop-blur shadow-sm rounded-lg p-3 flex flex-col items-center gap-2 ${
                        item.isCombo
                          ? "border-[#E5B9A8] ring-1 ring-[#E5B9A8]"
                          : "border-gray-200"
                      }`}
                    >
                      {item.isCombo && (
                        <div className="absolute -top-2 left-3 bg-[#E5B9A8] text-[#000000] text-[10px] px-2 py-0.5 font-semibold rounded">
                          Combo
                        </div>
                      )}

                      <a href={`/product/${item.product._id}`}>
                        <img
                          src={
                            item.product.images?.[0] ??
                            "https://via.placeholder.com/100x100?text=No+Image"
                          }
                          alt={item.product.name}
                          className="w-28 h-28 object-cover border border-gray-100 rounded"
                        />
                        <div className="flex flex-col items-end text-sm">
                          {item.isCombo ? (
                            <div>
                              <span className="line-through text-gray-400 text-xs mr-1">
                                ₹{item.basePrice.toFixed(2)}
                              </span>
                              <span className="text-[#000000] font-bold">
                                ₹{item.discountedPrice.toFixed(2)}
                              </span>
                            </div>
                          ) : (
                            <span className="text-[#000000] font-bold">
                              ₹{item.basePrice.toFixed(2)}
                            </span>
                          )}
                        </div>
                      </a>

                      <div className="text-center w-full">
                        <a href={`/product/${item.product._id}`}>
                          <h4 className="text-sm font-semibold truncate mb-1">
                            {item.product.name}
                          </h4>
                        </a>
                        <p className="text-[11px] text-gray-500 flex justify-center items-center gap-1">
                          <FaTruck /> In stock
                        </p>

                        <div className="mt-2 flex justify-center items-center border overflow-hidden bg-white rounded text-sm">
                          <button
                            onClick={() =>
                              handleQuantityChange(item.productId, -1)
                            }
                            className="px-2 bg-gray-100 hover:bg-gray-200 text-lg font-bold"
                          >
                            –
                          </button>
                          <div className="px-3 py-1 select-none">
                            {item.quantity}
                          </div>
                          <button
                            onClick={() =>
                              handleQuantityChange(item.productId, +1)
                            }
                            className="px-2 bg-gray-100 hover:bg-gray-200 text-lg font-bold"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </Slider>
            </div>
          </>
        )}
      </div>
      {/* -------------------- Summary column -------------------- */}
      <div className="md:col-start-2 md:col-span-2 ml-auto max-h-[calc(100vh-6rem)] overflow-y-auto pr-4 hide-scrollbar">
        <CouponBox
          couponInput={couponInput}
          setCouponInput={setCouponInput}
          couponDropdownOpen={couponDropdownOpen}
          setCouponDropdownOpen={setCouponDropdownOpen}
          filteredCoupons={filteredCoupons}
          selectedCoupon={selectedCoupon}
          handleSelectCoupon={handleSelectCoupon}
          handleSubmitCoupon={handleSubmitCoupon}
          setCouponModal={setCouponModal}
          couponError={couponError}
        />

        {/* Order Summary with full pricing details */}
        <div className="border p-5 bg-white/90 backdrop-blur rounded shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">Order Summary</h3>
            <span className="text-[11px] px-2 py-0.5 bg-[#E5B9A8] text-[#000000] font-bold rounded">
              Combo Applied
            </span>
          </div>

          <div className="text-sm space-y-2">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{subtotalVisible.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-[#000000] font-semibold">
              <span>Combo Discount (-)</span>
              <span>-₹{comboTotalDiscount.toFixed(2)}</span>
            </div>

            <div className="flex justify-between">
              <span>Delivery Charge (+)</span>
              <span>₹{deliveryCharge.toFixed(2)}</span>
            </div>

            <div
              className={`flex justify-between ${
                codCharge > 0 ? "" : "text-gray-400"
              }`}
            >
              <span>COD Charge (+)</span>
              <span>₹{codCharge.toFixed(2)}</span>
            </div>

            <div
              className={`flex justify-between ${
                giftCost > 0 ? "" : "text-gray-400"
              }`}
            >
              <span>Gift Packaging (+)</span>
              <span>₹{giftCost.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-[#000000] font-semibold">
              <span>Coupon Discount (-)</span>
              <span>-₹{couponDiscount.toFixed(2)}</span>
            </div>

            <hr className="my-2" />

            <div className="flex justify-between font-semibold text-lg">
              <span>Total</span>
              <span className="text-[#000000]">
                ₹{displayGrandTotal.toFixed(2)}
              </span>
            </div>

            <div className="mt-3 text-xs text-gray-600">
              <div>
                Note: Product discounts are already applied. An extra combo
                discount is shown above.
              </div>
            </div>
          </div>
        </div>

        {/* Payment, toggles + desktop place-order */}
        <div className="border rounded-xl p-5 bg-white/90 backdrop-blur-lg space-y-5 shadow-md">
          {/* GIFT OPTION */}
          <div
            onClick={toggleGift}
            className={`flex items-center justify-between p-4 rounded-lg border cursor-pointer transition-all duration-300 ${
              isGift
                ? "border-black bg-white shadow-md"
                : "border-gray-200 bg-gray-50 hover:bg-white"
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                  isGift ? "bg-black text-white" : "bg-gray-100 text-gray-600"
                }`}
              >
                <FaGift size={18} />
              </div>
              <div>
                <div className="text-sm font-semibold">
                  Treat entire order as a Gift
                </div>
                <div className="text-xs text-gray-500">
                  Add a small gift wrap for ₹30
                </div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={isGift}
              readOnly
              className="h-5 w-5 accent-black cursor-pointer"
            />
          </div>

          {/* SUBSCRIBE OPTION */}
          <div
            onClick={toggleSubscribe}
            className={`flex flex-col p-4 rounded-lg border cursor-pointer transition-all duration-300 max-w-md w-full ${
              isSubscribed
                ? "border-black bg-white shadow-md"
                : "border-gray-200 bg-gray-50 hover:bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                    isSubscribed
                      ? "bg-black text-white"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  <FaRedoAlt size={18} />
                </div>
                <div>
                  <div className="text-sm font-semibold">
                    Subscribe to this order
                  </div>
                  <div className="text-xs text-gray-500">
                    Automatically dispatch at chosen interval
                  </div>
                </div>
              </div>
              <input
                type="checkbox"
                checked={isSubscribed}
                readOnly
                className="h-5 w-5 accent-black cursor-pointer"
              />
            </div>

            <AnimatePresence>
              {isSubscribed && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-xs text-gray-700 mt-3 pl-1 break-words"
                >
                  This product will be automatically dispatched to your address
                  every quarter on a COD basis for regular consumption.
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* PAYMENT SECTION */}
          <div className="border rounded-lg p-4 bg-gray-50/60 backdrop-blur-sm shadow-sm">
            <label className="font-semibold text-gray-800 text-sm">
              Select Payment Method
            </label>

            <div className="flex flex-col gap-3 mt-3">
              {/* COD Option */}
              <label
                className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
                  paymentMethod === "COD"
                    ? "border-black bg-white shadow-md"
                    : "border-gray-200 bg-gray-50 hover:bg-white"
                }`}
                onClick={() => setPaymentMethod("COD")}
              >
                <div className="flex items-center gap-3">
                  <div className="bg-gray-200 p-2 rounded-md">
                    <FaMoneyBillWave size={20} className="text-green-700" />
                  </div>
                  <span className="text-sm font-medium text-gray-800">
                    Cash on Delivery
                  </span>
                </div>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="COD"
                  checked={paymentMethod === "COD"}
                  readOnly
                  className="accent-black h-4 w-4"
                />
              </label>

              {/* Prepaid Option */}
              <label
                className={`flex flex-col gap-2 p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
                  paymentMethod === "prepaid"
                    ? "border-black bg-white shadow-md"
                    : "border-gray-200 bg-gray-50 hover:bg-white"
                }`}
                onClick={() => setPaymentMethod("prepaid")}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-gray-200 p-2 rounded-md">
                      <FaCreditCard size={20} className="text-blue-600" />
                    </div>
                    <span className="text-sm font-medium text-gray-800">
                      Prepaid (Razorpay)
                    </span>
                  </div>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="prepaid"
                    checked={paymentMethod === "prepaid"}
                    readOnly
                    className="accent-black h-4 w-4"
                  />
                </div>

                {/* Razorpay options */}
                <AnimatePresence>
                  {paymentMethod === "prepaid" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="grid grid-cols-3 sm:grid-cols-6 gap-3 pt-2"
                    >
                      <div className="flex flex-col items-center text-xs text-gray-600">
                        <FaCreditCard size={22} className="text-blue-500" />
                        <span>Cards</span>
                      </div>
                      <div className="flex flex-col items-center text-xs text-gray-600">
                        <FaGooglePay size={22} className="text-black" />
                        <span>GPay</span>
                      </div>
                      <div className="flex flex-col items-center text-xs text-gray-600">
                        <SiPhonepe size={22} className="text-purple-700" />
                        <span>PhonePe</span>
                      </div>
                      <div className="flex flex-col items-center text-xs text-gray-600">
                        <SiPaytm size={22} className="text-blue-700" />
                        <span>Paytm</span>
                      </div>
                      <div className="flex flex-col items-center text-xs text-gray-600">
                        <SiAmazonpay size={22} className="text-orange-500" />
                        <span>Amazon Pay</span>
                      </div>
                      <div className="flex flex-col items-center text-xs text-gray-600">
                        <FaUniversity size={22} className="text-green-700" />
                        <span>Netbanking</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </label>
            </div>
          </div>

          {/* ORDER NOTES */}
          <div>
            <label
              htmlFor="orderNotes"
              className="block font-semibold mb-1 text-gray-800 text-sm"
            >
              Order Notes (optional)
            </label>
            <div className="relative">
              <FaRegStickyNote
                size={18}
                className="absolute left-3 top-3 text-gray-400"
              />
              <textarea
                id="orderNotes"
                rows={3}
                value={orderNotes}
                onChange={(e) => setOrderNotes(e.target.value)}
                className="w-full border p-3 pl-10 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black/60"
                placeholder="Any additional instructions or requests"
              />
            </div>
          </div>

          {/* Desktop Place Order (hidden on mobile) */}
          <div className="hidden md:block">
            <button
              onClick={handlePlaceOrder}
              className={`w-full text-center py-3 font-semibold transition-colors duration-200 rounded-lg ${
                cartItems.length === 0
                  ? "bg-gray-300 cursor-not-allowed text-gray-600"
                  : "bg-black text-white hover:opacity-90"
              }`}
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
      {/* -------------------- Sticky Mobile CTA (only one Place Order on mobile) -------------------- */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50">
        <div className="mx-3 mb-3 bg-white/95 backdrop-blur border border-[#E5B9A8] p-3 flex items-center justify-between rounded-lg shadow-md">
          <div className="text-sm">
            <div className="font-semibold">Grand Total</div>
            <div className="text-[#000000] font-bold">
              ₹{displayGrandTotal.toFixed(2)}
            </div>
          </div>
          <button
            onClick={handlePlaceOrder}
            className={`px-6 py-3 font-semibold rounded-lg shadow-sm ${
              cartItems.length === 0
                ? "bg-gray-300 cursor-not-allowed text-gray-600"
                : "bg-[#000000] text-white hover:opacity-90"
            }`}
          >
            Place Order
          </button>
        </div>
      </div>
      {/* -------------------- Coupon applied/removed modal (small) -------------------- */}
      {couponModal && (
        <div className="fixed inset-0 z-60 bg-black/40 flex items-center justify-center px-4">
          <div className="bg-white p-6 max-w-sm w-full rounded-lg shadow-lg">
            <h4 className="text-lg font-semibold mb-2 text-[#000000]">
              Coupon {couponModal.action}
            </h4>
            <p className="text-sm text-gray-600 mb-4">
              Coupon{" "}
              <span className="font-bold">{couponModal.coupon.code}</span> has
              been {couponModal.action === "applied" ? "applied" : "removed"}.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setCouponModal(null)}
                className="px-4 py-2 rounded-md border border-[#E5B9A8] text-gray-700"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
      {/* -------------------- Confirm modal for gift / subscribe -------------------- */}
      {confirmAction && (
        <div className="fixed inset-0 z-60 bg-black/40 flex items-center justify-center px-4">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full shadow-lg">
            <h4 className="text-lg font-semibold mb-2 text-[#000000]">
              {confirmAction.type === "gift"
                ? "Gift packaging"
                : "Subscribe order"}
            </h4>
            <p className="text-sm text-gray-600 mb-4">
              Are you sure you want to{" "}
              {confirmAction.value ? "enable" : "disable"}{" "}
              {confirmAction.type === "gift"
                ? "gift packaging (₹30 will be added)"
                : "subscription for this order"}
              ?
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={cancelConfirmToggle}
                className="px-4 py-2 rounded-md border border-[#E5B9A8] text-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={performConfirmToggle}
                className="px-4 py-2 rounded-md bg-[#000000] text-white"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// -----------------------------
// Add Address Modal
// -----------------------------
function AddAddressModal({
  isOpen,
  onClose,
  newAddress,
  setNewAddress,
  submitNewAddress,
  addressError,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center px-4">
      <form
        onSubmit={submitNewAddress}
        className="bg-white rounded-lg px-8 pt-8 pb-10 w-full max-w-xl relative shadow-xl border border-gray-200 animate-fadeIn"
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-black tracking-wide">
            + Add New Address
          </h3>
          <button
            type="button"
            onClick={onClose}
            tabIndex={-1}
            aria-label="Close"
            className="text-gray-500 hover:text-[#C21807] transition text-2xl leading-none"
          >
            &times;
          </button>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-2 gap-5">
          {[
            { name: "label", placeholder: "Label (e.g. Home, Work)" },
            { name: "street", placeholder: "Street", colSpan: 2 },
            { name: "city", placeholder: "City" },
            { name: "state", placeholder: "State" },
          ].map(({ name, placeholder, colSpan }) => (
            <input
              key={name}
              type="text"
              placeholder={placeholder}
              value={newAddress[name]}
              onChange={(e) =>
                setNewAddress((p) => ({ ...p, [name]: e.target.value }))
              }
              className={`border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-[#C21807]/70 focus:border-[#C21807]/70 outline-none ${
                colSpan ? `col-span-${colSpan}` : ""
              }`}
              required
            />
          ))}

          <input
            type="text"
            value="India"
            disabled
            className="border border-gray-200 p-3 rounded-md bg-gray-100 text-gray-500 cursor-not-allowed col-span-2"
          />

          <input
            type="text"
            placeholder="Pincode"
            value={newAddress.pincode}
            onChange={(e) =>
              setNewAddress((p) => ({ ...p, pincode: e.target.value }))
            }
            className="border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-[#C21807]/70 focus:border-[#C21807]/70 outline-none"
            required
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={newAddress.phone}
            onChange={(e) =>
              setNewAddress((p) => ({ ...p, phone: e.target.value }))
            }
            className="border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-[#C21807]/70 focus:border-[#C21807]/70 outline-none"
            required
          />
        </div>

        {/* Error Message */}
        {addressError && (
          <div className="text-[#C21807] mt-4 text-sm font-medium">
            {addressError}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          className="bg-black text-white rounded-md px-6 py-3 mt-6 w-full font-semibold text-base tracking-wide 
                     hover:bg-[#C21807] hover:shadow-lg transition-all duration-200"
        >
          Save Address
        </button>
      </form>
    </div>
  );
}

// -----------------------------
// Main Cart Page
// -----------------------------
const CartPage = () => {
  const { cart, createOrUpdateCart, clearCart, getCartByUserId, loading } =
    useCart();
  const { coupons } = useCoupon();
  const { user, updateLoggedInUser } = useContext(AuthContext);
  const navigate = useNavigate();

  // Step state: 1 = address, 2 = review
  const [step, setStep] = useState(1);

  const [cartItems, setCartItems] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [orderNotes, setOrderNotes] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [newAddress, setNewAddress] = useState(initialAddress);
  const [addressError, setAddressError] = useState("");
  const [selectedAddressIdx, setSelectedAddressIdx] = useState(0);
  const [isGift, setIsGift] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [availableCoupons, setAvailableCoupons] = useState([]);
  // Coupons
  const [selectedCoupon, setSelectedCoupon] = useState(null);
  const [couponError, setCouponError] = useState("");

  const [openCoupons, setOpenCoupons] = useState(false);
  const [couponInput, setCouponInput] = useState(selectedCoupon?.code || "");

  useEffect(() => {
    if (!Array.isArray(coupons)) {
      setAvailableCoupons([]);
      return;
    }

    const available = coupons?.filter(
      ({ user, isActive }) => (!user || !user._id) && Boolean(isActive)
    );
    console.log(coupons);
    setAvailableCoupons(available);
  }, [coupons]);

  const handleApplyCoupon = (code) => {
    if (!code) return;
    const match = (coupons || []).find(
      (c) =>
        c.code?.toLowerCase() === code.toLowerCase() && c.isActive && !c.user
    );
    if (!match) {
      setCouponError("Invalid or unavailable coupon code");
      setSelectedCoupon(null);
      return;
    }
    handleSelectCoupon(match);
  };

  const handleSubmitCoupon = () => {
    if (!couponInput.trim()) return;
    handleApplyCoupon(couponInput.trim());
  };

  const handleSelectCoupon = (coupon) => {
    if (!coupon) {
      // Deselect case—clear everything
      setCouponError("");
      setSelectedCoupon(null);
      return;
    }
    const actualSubtotal = subtotal + comboTotalDiscount;
    if (actualSubtotal < coupon.minimumAmount) {
      setCouponError(
        `Minimum order value for this coupon is ₹${coupon.minimumAmount}`
      );
      setSelectedCoupon(null);
      return;
    }
    setCouponError("");
    setSelectedCoupon(coupon);
    alert(`Coupon "${coupon.code}" selected!`);
  };

  const openModal = () => {
    setNewAddress(initialAddress);
    setAddressError("");
    setModalOpen(true);
  };
  const closeModal = () => setModalOpen(false);

  // Build cartItems from cart
  useEffect(() => {
    if (!cart?.items) {
      setCartItems([]);
      return;
    }
    setCartItems(
      cart.items.map(({ productId: product, quantity, isCombo = false }) => ({
        product,
        quantity,
        productId: product._id,
        isCombo,
      }))
    );
  }, [cart]);

  const handleQuantityChange = async (productId, delta) => {
    const item = cartItems.find((i) => i.productId === productId);
    if (!item) return;

    let newQuantity = item.quantity + delta;
    if (newQuantity < 1) newQuantity = 1;

    const updatedItems = cartItems.map((i) => ({
      productId: i.productId,
      quantity: i.productId === productId ? newQuantity : i.quantity,
      isCombo: i.isCombo,
    }));

    await createOrUpdateCart(user._id, updatedItems);
    await getCartByUserId(user._id);
  };

  useEffect(() => {
    if (user?.address?.length && selectedAddressIdx >= user.address.length) {
      setSelectedAddressIdx(0);
    }
  }, [user, selectedAddressIdx]);

  const handleSelectAddress = (idx) => setSelectedAddressIdx(idx);

  const submitNewAddress = async (e) => {
    e.preventDefault();
    if (
      !newAddress.label ||
      !newAddress.street ||
      !newAddress.city ||
      !newAddress.state ||
      !newAddress.pincode ||
      !newAddress.phone
    ) {
      setAddressError("All fields except country are required.");
      return;
    }
    setAddressError("");
    const updatedAddresses = [...(user.address || []), newAddress];
    try {
      await updateLoggedInUser({
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: updatedAddresses,
      });
      closeModal();
      setSelectedAddressIdx(updatedAddresses.length - 1);
    } catch (err) {
      setAddressError("Failed to add address. Try again.");
    }
  };

  // ---------- Totals & Discounts (same logic preserved) ----------
  let subtotal = 0;
  let comboTotalDiscount = 0;

  const cartItemDetails = cartItems.map((item) => {
    const basePrice = item.product?.finalPrice ?? item.product?.price ?? 0;
    const comboDiscount = item.isCombo ? basePrice * 0.1 : 0;
    const discountedPrice = item.isCombo ? basePrice * 0.9 : basePrice;
    const totalPrice = discountedPrice * item.quantity;
    subtotal += totalPrice;
    if (item.isCombo) comboTotalDiscount += comboDiscount * item.quantity;
    return {
      ...item,
      basePrice,
      discountedPrice,
      comboDiscount,
      totalPrice,
      product: item.product,
    };
  });

  const deliveryCharge = subtotal < 500 && subtotal > 0 ? 100 : 0;

  let couponDiscount = 0;
  if (selectedCoupon) {
    if (selectedCoupon.discountType === "percentage") {
      couponDiscount = Math.round(
        ((subtotal + comboTotalDiscount) * selectedCoupon.discountValue) / 100
      );
    } else if (selectedCoupon.discountType === "fixed") {
      couponDiscount = selectedCoupon.discountValue;
    }
    couponDiscount = Math.min(
      couponDiscount,
      Math.max(0, subtotal + comboTotalDiscount)
    );
  }

  const grandTotal = subtotal + deliveryCharge - couponDiscount;
  const freeShippingDelta = Math.max(0, 500 - subtotal);

  // ---------- Place order (same logic preserved) ----------
  const handlePlaceOrder = async () => {
    if (!user?._id) {
      alert("Please login to place order");
      return;
    }

    const itemsPayload = cartItems.map(({ productId, quantity, isCombo }) => ({
      productId,
      quantity,
      isCombo,
    }));

    const baseOrderPayload = {
      userId: user._id,
      items: itemsPayload,
      totalAmount: grandTotal,
      shippingAddress: user.address?.[selectedAddressIdx] || {},
      orderNotes,
      deliveryCharge,
      codCharge: paymentMethod === "COD" ? 50 : 0,
      giftCost: isGift ? 30 : 0,
      isGift,
      isSubscribed,
      couponId: selectedCoupon?._id || null,
      couponCode: selectedCoupon?.code || null,
      couponDiscount: selectedCoupon?.discountValue || 0,
      discountOnCombo: comboTotalDiscount,
      grandTotal,
      userMail: user.email,
      adminEmail: [
        "seleneorders@yahoo.com",
        "selenecare@yahoo.com",
        "iec2018055@iiita.ac.in",
        "akshatslnk121@gmail.com",
        "chitranshsharma1211@gmail.com",
      ],
    };

    if (paymentMethod === "COD") {
      try {
        const res = await axios.post("/order/place", {
          ...baseOrderPayload,
          paymentMethod: "COD",
          paymentStatus: "paid",
        });
        if (res?.data && res.data.data._id) {
          navigate(`/order-details/${res.data.data._id}`);
          clearCart(user._id);
        } else {
          alert("Order placed but unable to get order ID for redirect.");
        }
      } catch (error) {
        alert(
          "Error placing order: " +
            (error.response?.data?.message || error.message)
        );
      }
    } else if (paymentMethod.toLowerCase() === "prepaid") {
      const res = await loadScript(
        "https://checkout.razorpay.com/v1/checkout.js"
      );
      if (!res) {
        alert(
          "Failed to load Razorpay SDK. Please check your internet connection."
        );
        return;
      }
      try {
        const orderRes = await axios.post("/order/create-razorpay-order", {
          amount: Math.round(grandTotal),
          currency: "INR",
        });
        const { orderId, currency, amount } = orderRes.data;
        const options = {
          key: import.meta.env.VITE_KEY_ID,
          amount: amount.toString(),
          currency,
          name: "Selene Care",
          description: "Order Payment",
          order_id: orderId,
          handler: async function (response) {
            try {
              const res = await axios.post("/order/place", {
                ...baseOrderPayload,
                paymentMethod: "prepaid",
                paymentStatus: "paid",
                paymentData: {
                  razorpayOrderId: response.razorpay_order_id,
                  razorpayPaymentId: response.razorpay_payment_id,
                  razorpaySignature: response.razorpay_signature,
                },
              });
              if (res?.data && res.data.data._id) {
                navigate(`/order-details/${res.data.data._id}`);
              } else {
                alert("Order placed but unable to get order ID for redirect.");
              }
            } catch (error) {
              alert(
                "Error placing order: " +
                  (error.response?.data?.message || error.message)
              );
            }
          },
          prefill: { name: user.name, email: user.email, contact: user.phone },
          theme: { color: "#006400" },
        };
        const paymentObject = new window.Razorpay(options);
        paymentObject.open();
      } catch (error) {
        alert(
          "Failed to initialize payment: " +
            (error.response?.data?.message || error.message)
        );
      }
    }
  };

  if (!cart || loading) return <CartLoader />;

  return (
    <div className="min-h-screen w-full bg-cover bg-center">
      {/* gradient overlay for depth */}
      <div className="min-h-screen w-full">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 pt-6 pb-28 md:pb-10">
          {/* Header / Stepper */}
          <Stepper step={step} setStep={setStep} user={user} cart={cart} />

          {/* Step Containers */}
          <div className="space-y-6">
            {/* Step 1: Address */}
            {step === 1 && (
              <div className="border border-[#E5B9A8] bg-white/80 backdrop-blur p-5 md:p-6">
                <AddressStep
                  user={user}
                  selectedAddressIdx={selectedAddressIdx}
                  onSelectAddress={handleSelectAddress}
                  onOpenModal={openModal}
                />
                <div className="mt-6 flex justify-end">
                  <button
                    onClick={() => setStep(2)}
                    disabled={cartItems.length === 0 || !user?.address?.length}
                    className="px-6 py-3 bg-[#000000] text-white font-semibold hover:opacity-90"
                  >
                    Continue to Review & Pay
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Review & Pay */}
            {step === 2 && (
              <div className="w-full max-w-full mx-auto bg-white/80 backdrop-blur p-5 md:p-8 my-6">
                <ReviewStep
                  user={user}
                  cartItems={cartItems}
                  cartItemDetails={cartItemDetails}
                  subtotal={subtotal}
                  comboTotalDiscount={comboTotalDiscount}
                  deliveryCharge={deliveryCharge}
                  couponInput={couponInput}
                  setCouponInput={setCouponInput}
                  couponError={couponError}
                  openCoupons={openCoupons}
                  setOpenCoupons={setOpenCoupons}
                  availableCoupons={availableCoupons}
                  selectedCoupon={selectedCoupon}
                  handleSelectCoupon={handleSelectCoupon}
                  handleSubmitCoupon={handleSubmitCoupon}
                  handleQuantityChange={handleQuantityChange}
                  paymentMethod={paymentMethod}
                  setPaymentMethod={setPaymentMethod}
                  grandTotal={grandTotal}
                  isGift={isGift}
                  setIsGift={setIsGift}
                  isSubscribed={isSubscribed}
                  setIsSubscribed={setIsSubscribed}
                  orderNotes={orderNotes}
                  setOrderNotes={setOrderNotes}
                  handlePlaceOrder={handlePlaceOrder}
                />

                {/* Free shipping helper visible on desktop */}
                <div className="hidden md:flex justify-between items-center mt-6 px-4 py-3 rounded-2xl bg-gradient-to-r from-emerald-50 to-pink-50 border border-gray-200">
                  <div className="text-sm text-gray-700">
                    You’re{" "}
                    <span className="text-red-600 font-semibold">
                      ₹{freeShippingDelta.toFixed(2)}
                    </span>{" "}
                    away from free shipping!
                  </div>
                  <button
                    onClick={() => setStep(1)}
                    className="px-4 py-2 rounded-xl border border-gray-300 hover:bg-white"
                  >
                    Edit Address
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal lives at root */}
      <AddAddressModal
        isOpen={modalOpen}
        onClose={closeModal}
        newAddress={newAddress}
        setNewAddress={setNewAddress}
        submitNewAddress={submitNewAddress}
        addressError={addressError}
      />
    </div>
  );
};

export default CartPage;

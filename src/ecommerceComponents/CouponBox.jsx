import React, { useRef, useEffect, useState, useLayoutEffect } from "react";
import ReactDOM from "react-dom";
import { IoClose } from "react-icons/io5";

export default function CouponBox({
  couponInput,
  setCouponInput,
  couponDropdownOpen,
  setCouponDropdownOpen,
  filteredCoupons = [],
  selectedCoupon,
  handleSelectCoupon,
  handleSubmitCoupon,
  setCouponModal, // No longer used for confirmation
  couponError,
}) {
  const inputRef = useRef(null);
  const dropdownRef = useRef(null);
  const [dropdownStyle, setDropdownStyle] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(typeof document !== "undefined");
  }, []);

  const updatePosition = () => {
    const el = inputRef.current;
    if (!el) return setDropdownStyle(null);
    const rect = el.getBoundingClientRect();
    setDropdownStyle({
      position: "absolute",
      top: `${rect.bottom + window.scrollY}px`,
      left: `${rect.left + window.scrollX}px`,
      width: `${rect.width}px`,
      zIndex: 99999,
    });
  };

  useLayoutEffect(() => {
    if (!couponDropdownOpen) return;
    updatePosition();
    const onScroll = () => updatePosition();
    const onResize = () => updatePosition();
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, [couponDropdownOpen, filteredCoupons.length]);

  useEffect(() => {
    if (!couponDropdownOpen) return;

    const onDocClick = (e) => {
      if (inputRef.current?.contains(e.target) || dropdownRef.current?.contains(e.target)) {
        return;
      }
      setCouponDropdownOpen(false);
    };

    const onKey = (e) => {
      if (e.key === "Escape") setCouponDropdownOpen(false);
    };

    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("touchstart", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("touchstart", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [couponDropdownOpen, setCouponDropdownOpen]);

  const dropdown = (
    <div
      ref={dropdownRef}
      style={dropdownStyle}
      className="bg-white rounded-md shadow-lg overflow-auto max-h-[60vh] w-[90vw] max-w-md mx-auto"
      role="listbox"
      aria-label="Coupon suggestions"
    >
      <div className="p-2 space-y-2">
        {filteredCoupons.map((c) => {
          const isSelected = selectedCoupon?._id === c._id;
          return (
            <button
              key={c._id}
              type="button"
              onClick={() => {
                if (isSelected) {
                  handleSelectCoupon(null);
                  setCouponInput("");
                  // Removed modal call, apply instantly
                } else {
                  handleSelectCoupon(c);
                  setCouponInput(c.code || "");
                  // Removed modal call, apply instantly
                }
                setCouponDropdownOpen(false);
              }}
              className={`w-full flex items-stretch overflow-hidden rounded border ${
                isSelected ? "ring-2 ring-[#4c1d95]" : "hover:border-[#E5B9A8]"
              }`}
            >
              <div className="w-24 flex-shrink-0 bg-gray-50 flex items-center justify-center px-3">
                <div className="text-sm font-bold text-gray-800">{c.code}</div>
              </div>
              <div className="flex-1 bg-white px-3 py-2 text-left">
                <div className="flex justify-between items-center">
                  <div className="text-sm font-semibold text-gray-800">{c.title || c.code}</div>
                  <div className="text-xs text-gray-500">
                    {c.minimumAmount ? `Min ₹${c.minimumAmount}` : ""}
                  </div>
                </div>
                <div className="text-xs text-gray-600 mt-1">
                  {c.discountType === "percentage"
                    ? `${c.discountValue}% off`
                    : `₹${c.discountValue} off`}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="border p-4 bg-white/90 shadow-sm relative">
      <h3 className="font-semibold mb-3">Apply Coupon</h3>

      <div className="relative mb-2">
        <div className="flex gap-2 items-center">
          <div className="relative flex-grow">
            <input
              ref={inputRef}
              type="text"
              placeholder="Enter coupon code"
              value={couponInput}
              onChange={(e) => {
                setCouponInput(e.target.value);
                setCouponDropdownOpen(true);
              }}
              onFocus={() => setCouponDropdownOpen(true)}
              className="w-full border px-3 py-2 rounded pr-9"
              aria-label="coupon-input"
              autoComplete="off"
            />

            {selectedCoupon && (
              <button
                type="button"
                onClick={() => {
                  handleSelectCoupon(null);
                  setCouponInput("");
                }}
                aria-label="Clear coupon"
                className="absolute inset-y-0 right-2 flex items-center text-gray-500 hover:text-red-500"
              >
                <IoClose size={18} />
              </button>
            )}
          </div>

          <button
            onClick={() => {
              handleSubmitCoupon();
              setCouponDropdownOpen(false);
            }}
            className={`px-4 py-2 text-sm font-medium active:scale-95 transition bg-[#C21807] rounded text-white shadow-sm ${
              !couponInput ? "opacity-50 cursor-not-allowed" : ""
            }`}
            disabled={!couponInput}
          >
            Submit
          </button>
        </div>

        {couponError && <div className="text-xs text-red-500 mt-2">{couponError}</div>}
      </div>

      {mounted && couponDropdownOpen && filteredCoupons?.length > 0 && ReactDOM.createPortal(dropdown, document.body)}
    </div>
  );
}

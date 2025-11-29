import React, { createContext, useContext, useState, useEffect } from "react";
import { getCoupons, getCouponById } from "../services/ecommerceServices/coupon.service";

const CouponContext = createContext();

export const CouponProvider = ({ children }) => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all coupons
  const fetchCoupons = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getCoupons();
      
      setCoupons(data.data || []);
      
    } catch (err) {
      setError(err.message || "Failed to fetch coupons");
      setCoupons([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch one coupon by ID
  const fetchCouponById = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getCouponById(id);
      return data.data || null;
    } catch (err) {
      setError(err.message || "Failed to fetch coupon");
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Fetch coupons when provider mounts
  useEffect(() => {
    fetchCoupons();
    // eslint-disable-next-line
  }, []);

  return (
    <CouponContext.Provider
      value={{ coupons, loading, error, fetchCoupons, fetchCouponById }}
    >
      {children}
    </CouponContext.Provider>
  );
};

export const useCoupon = () => useContext(CouponContext);

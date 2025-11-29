import axios from "../../utils/axiosConfig.js";



export const getCoupons = async () => {
  try {
    const response = await axios.get(`/coupon/list`);
    console.log(response.data)
    return response.data
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to fetch coupons");
  }
};
export const getCouponById = async (id) => {
  try {
    const response = await axios.get(`/coupon/${id}`);
    console.log(response.data)
    return response.data
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to coupon by ID");
  }
};




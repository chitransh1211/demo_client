import axios from "../../utils/axiosConfig.js";


export const createOrUpdateCart = async (userId, items) => {
  try {
    const response = await axios.post(`/cart/create-or-update`, {userId, items});
    console.log(response.data)
    return response.data
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Create or Update Cart");
  }
};
export const toggleGiftStatus = async (userId, productId, isGift) => {
  try {
    const response = await axios.patch(`/cart/toggle-gift`, {userId, productId, isGift});
    console.log(response.data)
    return response.data
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to toggle gift status of the product in the cart");
  }
};
export const toggleSubscribedStatus = async (userId, productId, isSubscribed) => {
  try {
    const response = await axios.patch(`/cart/toggle-subscribed`, {userId, productId, isSubscribed});
    console.log(response.data)
    return response.data
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to toggle subscription status of the product in the cart");
  }
};



export const getCartByUserId = async (userId) => {
  try {
    const response = await axios.get(`/cart/${userId}`);
    return response;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Get Cart By User Id");
  }
};


export const removeCartItem = async (userId, productId) => {
  try {
    const response = await axios.patch(`/cart/remove-item`, { userId, productId });
    return response;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Remove Cart Item");
  }
};


export const clearCart = async (userId) => {
  try {
    const response = await axios.patch(`/cart/clear/${userId}`);
    return response.data;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Clear Cart Items");
  }
};
export const deleteCart = async (userId) => {
  try {
    const response = await axios.patch(`/cart/delete/${userId}`);
    return response.data;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Delete Cart");
  }
};

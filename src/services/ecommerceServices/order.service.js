import axios from "../../utils/axiosConfig.js";

export const placeNewOrder = async (
  userId,
  items,
  totalAmount,
  shippingAddress,
  paymentMethod,
  orderNotes
) => {
  try {
    const response = await axios.post(`/order/place`, {
      userId,
      items,
      totalAmount,
      shippingAddress,
      paymentMethod,
      orderNotes,
    });
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Place New Order");
  }
};

export const getUserOrders = async (userId) => {
  try {
    const response = await axios.get(`/order/${userId}`);
    return response;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Get User Orders");
  }
};
export const getOrderById = async (orderId) => {
  try {
    const response = await axios.get(`/order/${orderId}`);
    return response;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Get Order By ID");
  }
};
export const getAllOrders = async () => {
  try {
    const response = await axios.get(`/order/all`);
    return response;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Get All Orders");
  }
};

export const updatePaymentStatus = async (orderId, status) => {
  try {
    const response = await axios.patch(`/order/payment-status/${orderId}`, {
      status,
    });
    return response.data;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Update Payment Status");
  }
};
export const updateDeliveryStatus = async (orderId, status) => {
  try {
    const response = await axios.patch(`/order/delivery-status/${orderId}`, {
      status,
    });
    return response.data;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Update Delivery Status");
  }
};
export const cancelOrder = async (orderId) => {
  try {
    const response = await axios.patch(`/order/cancel/${orderId}`);
    return response.data;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Cancel Order");
  }
};
export const deleteOrder = async (orderId) => {
  try {
    const response = await axios.delete(`/order/delete/${orderId}`);
    return response.data;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Delete Order");
  }
};

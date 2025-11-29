import React, { createContext, useContext, useState, useEffect } from "react";
import {
  placeNewOrder,
  getUserOrders,
  getAllOrders,
  updatePaymentStatus,
  updateDeliveryStatus,
  cancelOrder,
  deleteOrder,
  getOrderById
} from "../services/orderService";

const OrderContext = createContext();

export const useOrder = () => useContext(OrderContext);

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);
  const [userOrders, setUserOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all orders (admin use-case)
  const fetchAllOrders = async () => {
    try {
      setLoading(true);
      const response = await getAllOrders();
      setOrders(response.data);
    } catch (err) {
      setError(err.message || "Error fetching all orders");
    } finally {
      setLoading(false);
    }
  };

  // Fetch orders for a specific user
  const fetchUserOrders = async (userId) => {
    try {
      setLoading(true);
      const response = await getUserOrders(userId);
      setUserOrders(response.data);
    } catch (err) {
      setError(err.message || "Error fetching user orders");
    } finally {
      setLoading(false);
    }
  };

  // Place a new order
  const createOrder = async (orderData) => {
    try {
      setLoading(true);
      const newOrder = await placeNewOrder(
        orderData.userId,
        orderData.items,
        orderData.totalAmount,
        orderData.shippingAddress,
        orderData.paymentMethod,
        orderData.orderNotes
      );
      // Optional: Refetch orders after placing
      await fetchUserOrders(orderData.userId);
      return newOrder;
    } catch (err) {
      setError(err.message || "Failed to place order");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Update payment status
  const changePaymentStatus = async (orderId, status) => {
    try {
      setLoading(true);
      const updated = await updatePaymentStatus(orderId, status);
      await fetchAllOrders();
      return updated;
    } catch (err) {
      setError(err.message || "Failed to update payment status");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Update delivery status
  const changeDeliveryStatus = async (orderId, status) => {
    try {
      setLoading(true);
      const updated = await updateDeliveryStatus(orderId, status);
      await fetchAllOrders();
      return updated;
    } catch (err) {
      setError(err.message || "Failed to update delivery status");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Cancel order
  const cancelUserOrder = async (orderId) => {
    try {
      setLoading(true);
      const canceled = await cancelOrder(orderId);
      await fetchAllOrders();
      return canceled;
    } catch (err) {
      setError(err.message || "Failed to cancel order");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Delete order
  const deleteUserOrder = async (orderId) => {
    try {
      setLoading(true);
      const deleted = await deleteOrder(orderId);
      await fetchAllOrders();
      return deleted;
    } catch (err) {
      setError(err.message || "Failed to delete order");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        userOrders,
        loading,
        error,
        fetchAllOrders,
        fetchUserOrders,
        createOrder,
        changePaymentStatus,
        changeDeliveryStatus,
        cancelUserOrder,
        deleteUserOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

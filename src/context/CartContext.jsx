import React, { createContext, useState, useContext, useEffect } from "react";
import {
  createOrUpdateCart as createOrUpdateCartService,
  getCartByUserId as getCartByUserIdService,
  removeCartItem as removeCartItemService,
  clearCart as clearCartService,
  deleteCart as deleteCartService,
  toggleGiftStatus,
  toggleSubscribedStatus,
} from "../services/ecommerceServices/cart.service";
import { AuthContext } from "./AuthContext";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(null);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showCartSidebar, setShowCartSidebar] = useState(false);
  const {user} = useContext(AuthContext)
  const resetStatus = () => {
    setError("");
    setSuccess("");
  };
  useEffect(() => {
    console.log(cart);
  }, [cart]);

  const createOrUpdateCart = async (userId, items) => {
    resetStatus();
    setLoading(true);
    try {
      const data = await createOrUpdateCartService(userId, items);
      setCart(data);
      console.log(data.data);
      setSuccess("Cart updated successfully.");
      getCartByUserId(user._id)
      return data
      // setShowCartSidebar(true);
    } catch (err) {
      setError(err.message || "Failed to update cart.");
    } finally {
      setLoading(false);
    }
  };
  const toggleGift = async (userId, productId, isGift) => {
    resetStatus();
    setLoading(true);
    console.log(userId)
    console.log(productId)
    console.log(isGift)
    try {
      
      const data = await toggleGiftStatus(userId, productId, isGift);
      setCart(data);
      console.log(data.data);
      setSuccess("Cart Gift Status Updated Successfully.");
    } catch (err) {
      setError(err.message || "Failed to update cart.");
    } finally {
      setLoading(false);
    }
  };
  const toggleSubscribed = async (userId, productId, isSubscribed) => {
    resetStatus();
    setLoading(true);
    try {
      const data = await toggleSubscribedStatus(
        userId,
        productId,
        isSubscribed
      );
      setCart(data);
      console.log(data.data);
      setSuccess("Cart Subscription Status Updated Successfully.");
    } catch (err) {
      setError(err.message || "Failed to update cart.");
    } finally {
      setLoading(false);
    }
  };

  const getCartByUserId = async (userId) => {
    resetStatus();
    setLoading(true);
    try {
      const { data } = await getCartByUserIdService(userId);
      setCart(data.data);
      console.log(data.data);
    } catch (err) {
      setError(err.message || "Failed to fetch cart.");
    } finally {
      setLoading(false);
    }
  };

  const removeCartItem = async (userId, productId) => {
    resetStatus();
    setLoading(true);
    try {
      const { data } = await removeCartItemService(userId, productId);
      setCart(data);
      setSuccess("Item removed successfully.");
    } catch (err) {
      setError(err.message || "Failed to remove item.");
    } finally {
      setLoading(false);
    }
  };

  const clearCart = async (userId) => {
    resetStatus();
    setLoading(true);
    try {
      const data = await clearCartService(userId);
      setCart(data);
      setSuccess("Cart cleared.");
    } catch (err) {
      setError(err.message || "Failed to clear cart.");
    } finally {
      setLoading(false);
    }
  };

  const deleteCart = async (userId) => {
    resetStatus();
    setLoading(true);
    try {
      const data = await deleteCartService(userId);
      setCart(null);
      setSuccess("Cart deleted.");
    } catch (err) {
      setError(err.message || "Failed to delete cart.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        error,
        success,
        showCartSidebar,
        setShowCartSidebar,
        createOrUpdateCart,
        getCartByUserId,
        removeCartItem,
        clearCart,
        deleteCart,
        toggleGift,
        toggleSubscribed,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);

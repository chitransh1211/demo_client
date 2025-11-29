import React, { useEffect, useState, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../../context/CartContext";
import { AuthContext } from "../../context/AuthContext";
import { Link } from "react-router-dom";
import CartLoader from "../CartLoader";

const CartSidebar = ({ isOpen, onClose }) => {
  const { cart, getCartByUserId, createOrUpdateCart, removeCartItem, loading } =
    useCart();

  const { user } = useContext(AuthContext);
  const userId = user?._id;
  const [cartItems, setCartItems] = useState([]);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    if (userId) getCartByUserId(userId);
  }, [userId]);

  useEffect(() => {
    if (!cart?.items) {
      setCartItems([]);
      return;
    }
    const detailedItems = cart.items.map(
      ({ productId: product, quantity, isCombo }) => ({
        product,
        productId: product._id,
        quantity,
        isCombo: isCombo ?? false,
      })
    );
    setCartItems(detailedItems);
  }, [cart]);

  const handleQuantityChange = async (productId, delta) => {
    setIsUpdating(true);
    const item = cartItems.find((i) => i.productId === productId);
    if (!item) return;

    let newQuantity = item.quantity + delta;
    if (newQuantity < 1) newQuantity = 1;

    const updatedItems = cartItems.map((i) => ({
      productId: i.productId,
      quantity: i.productId === productId ? newQuantity : i.quantity,
      isCombo: i.isCombo,
    }));

    await createOrUpdateCart(userId, updatedItems);
    await getCartByUserId(userId);
    setIsUpdating(false);
  };

  const handleDelete = async (productId) => {
    setIsUpdating(true);
    await removeCartItem(userId, productId);
    await getCartByUserId(userId);
    setIsUpdating(false);
  };

  const subtotal = cartItems.reduce((acc, item) => {
    const basePrice = item.product.finalPrice ?? item.product.price ?? 0;
    const price = item.isCombo ? basePrice * 0.9 : basePrice;
    return acc + price * item.quantity;
  }, 0);

  if (loading || isUpdating) {
    return <CartLoader title="Hang On! Your Cart is Being Prepared" />;
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-white z-40"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            className="fixed top-0 right-0 z-50 w-full max-w-lg bg-white p-6 shadow-2xl overflow-y-auto h-full"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-500 hover:text-black transition"
              aria-label="Close cart sidebar"
            >
              ✕
            </button>

            {/* Header */}
            <h2 className="text-2xl font-semibold mb-6 border-b pb-4 text-gray-900 tracking-wide">
              Your Cart
            </h2>

            {/* Free Delivery Progress */}
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-800 font-medium">
                  Free Delivery Progress
                </span>
                <span className="text-gray-800">
                  ₹{subtotal.toFixed(2)} / ₹500
                </span>
              </div>

              <div className="w-full bg-gray-200 h-3 overflow-hidden rounded-full">
                <motion.div
                  className="h-3 bg-black"
                  initial={{ width: 0 }}
                  animate={{
                    width: `${Math.min((subtotal / 500) * 100, 100)}%`,
                  }}
                  transition={{ type: "spring", stiffness: 100, damping: 20 }}
                />
              </div>

              <p className="mt-2 text-sm text-center text-gray-700 font-medium">
                {subtotal >= 500
                  ? "You’ve unlocked Free Delivery!"
                  : `Add ₹${(500 - subtotal).toFixed(
                      2
                    )} more to unlock free delivery.`}
              </p>
            </div>

            {/* Cart items */}
            <div className="space-y-6">
              {cartItems.length === 0 ? (
                <p className="text-center text-gray-500 text-lg py-20">
                  Your cart is empty
                </p>
              ) : (
                cartItems.map((item) => {
                  const basePrice =
                    item.product.finalPrice ?? item.product.price ?? 0;
                  const comboPrice = item.isCombo ? basePrice * 0.9 : basePrice;

                  return (
                    <motion.div
                      key={item.productId}
                      className={`relative flex items-center gap-4 bg-white border border-gray-200 p-4 shadow-sm hover:shadow-md transition`}
                      whileHover={{ scale: 1.01 }}
                    >
                      {/* Delete (X) button */}
                      <button
                        onClick={() => handleDelete(item.productId)}
                        className="absolute top-2 right-2 text-gray-500 hover:text-black text-lg font-bold transition-transform transform hover:scale-110"
                      >
                        ×
                      </button>

                      <img
                        src={
                          item.product.images && item.product.images[0]
                            ? item.product.images[0]
                            : "https://placehold.co/400x400.png"
                        }
                        alt={item.product.name}
                        className="w-24 h-24 object-cover border border-gray-200"
                      />

                      <div className="flex-1 flex flex-col">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-base font-semibold text-gray-800 line-clamp-2">
                            {item.product.name}
                          </h3>
                          <span className="text-base font-semibold text-gray-900">
                            ₹{comboPrice.toFixed(2)}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <button
                            onClick={() =>
                              handleQuantityChange(item.productId, -1)
                            }
                            className="w-8 h-8 border border-gray-300 hover:bg-gray-100 flex items-center justify-center text-lg font-bold text-gray-700 transition"
                          >
                            –
                          </button>

                          <input
                            type="text"
                            readOnly
                            value={item.quantity}
                            className="w-12 text-center bg-gray-100 py-1 text-gray-800 font-semibold"
                          />

                          <button
                            onClick={() =>
                              handleQuantityChange(item.productId, 1)
                            }
                            className="w-8 h-8 border border-gray-300 hover:bg-gray-100 flex items-center justify-center text-lg font-bold text-gray-700 transition"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>

            {/* Subtotal & checkout */}
            <div className="border-t mt-6 pt-4 flex justify-between items-center">
              <span className="text-sm text-gray-600">Subtotal:</span>
              <span className="text-xl font-bold text-gray-900">
                ₹{subtotal.toFixed(2)}
              </span>
            </div>

            <Link to="/checkout" tabIndex={cartItems.length === 0 ? -1 : 0}>
              <motion.button
                whileTap={{ scale: 0.97 }}
                disabled={cartItems.length === 0}
                onClick={onClose}
                className={`mt-6 w-full text-center py-3 font-semibold shadow-md transition-colors duration-200 rounded
                  ${
                    cartItems.length === 0
                      ? "bg-gray-300 cursor-not-allowed text-gray-600"
                      : "bg-[#000000] text-white hover:bg-[#1f1f1f]"
                  }
                `}
              >
                Checkout
              </motion.button>
            </Link>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartSidebar;

import React, { useContext, useEffect, useState } from "react";
import axios from "../utils/axiosConfig";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";
import Loading from "./Loading";

const ORDERS_PER_PAGE = 5;

const UserOrders = () => {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    if (!user?._id) return;

    const fetchOrders = async () => {
      try {
        const response = await axios.get(`/order/user/${user._id}`);
        setOrders(response?.data?.data || []);
      } catch (error) {
        console.error("Failed to fetch orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

  const totalPages = Math.ceil(orders.length / ORDERS_PER_PAGE);
  const paginatedOrders = orders.slice(
    (currentPage - 1) * ORDERS_PER_PAGE,
    currentPage * ORDERS_PER_PAGE
  );

  if (loading)
    return (
      <div className="flex justify-center items-center h-64">
        <Loading className="w-8 h-8 animate-spin text-[#000000]" />
      </div>
    );

  if (orders.length === 0)
    return (
      <div className="flex flex-col justify-center items-center h-64 text-gray-500">
        <p className="text-lg font-medium">No orders found</p>
      </div>
    );

  return (
    <div className="max-w-5xl mx-auto p-6 sm:p-10 text-gray-800">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-semibold text-[#000000] tracking-tight">
          My Orders
        </h2>
        <div className="w-24 h-[2px] bg-[#000000] mx-auto mt-3 mb-4"></div>
      </div>

      {/* Pagination Controls */}
      <div className="flex justify-between items-center mb-6 flex-wrap gap-3">
        <p className="text-sm text-gray-600">
          Showing{" "}
          <span className="font-medium">
            {(currentPage - 1) * ORDERS_PER_PAGE + 1}
          </span>{" "}
          -{" "}
          <span className="font-medium">
            {Math.min(currentPage * ORDERS_PER_PAGE, orders.length)}
          </span>{" "}
          of <span className="font-medium">{orders.length}</span> orders
        </p>

        <div className="flex items-center gap-2">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
            className={`px-3 py-1.5 text-sm rounded-md border transition-all ${
              currentPage === 1
                ? "text-gray-400 border-gray-200 cursor-not-allowed"
                : "text-[#000000] border-[#000000] hover:bg-[#000000] hover:text-white"
            }`}
          >
            ← Prev
          </button>
          <span className="text-sm text-gray-600">
            Page <span className="font-medium">{currentPage}</span> of{" "}
            <span className="font-medium">{totalPages}</span>
          </span>
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
            className={`px-3 py-1.5 text-sm rounded-md border transition-all ${
              currentPage === totalPages
                ? "text-gray-400 border-gray-200 cursor-not-allowed"
                : "text-[#000000] border-[#000000] hover:bg-[#000000] hover:text-white"
            }`}
          >
            Next →
          </button>
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-6">
        {paginatedOrders.map((order) => (
          <div
            key={order._id}
            className="border border-gray-200 shadow-sm hover:shadow-md transition-all bg-white p-6 rounded-lg group"
          >
            {/* Header */}
            <div className="flex justify-between flex-wrap gap-3 items-center mb-4">
              <h3 className="font-medium text-lg text-gray-900">
                Order{" "}
                <span className="text-[#000000] font-semibold">
                  #{order._id.slice(-6)}
                </span>
              </h3>
              <Link
                to={`/order-details/${order._id}`}
                className="text-sm font-medium text-[#000000] hover:underline hover:tracking-wide transition-all"
              >
                View Details →
              </Link>
            </div>

            {/* Status + Date */}
            <div className="flex flex-wrap gap-4 mb-5 text-sm">
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  order.deliveryStatus === "delivered"
                    ? "bg-green-100 text-green-700"
                    : order.deliveryStatus === "pending"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {order.deliveryStatus}
              </span>
              <span
                className={`font-medium ${
                  order.paymentStatus === "paid"
                    ? "text-[#000000]"
                    : "text-red-600"
                }`}
              >
                {order.paymentMethod} • {order.paymentStatus}
              </span>
              <span className="text-gray-500">
                {new Date(order.createdAt).toLocaleDateString("en-IN", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </span>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-200 my-4"></div>

            {/* Order Details */}
            <div className="grid md:grid-cols-3 gap-6 text-sm">
              <div className="space-y-2">
                <p>
                  <span className="font-medium text-gray-700">
                    Total Amount:
                  </span>{" "}
                  ₹{order.totalAmount}
                </p>
                <p>
                  <span className="font-medium text-gray-700">
                    Grand Total:
                  </span>{" "}
                  <span className="text-[#000000] font-semibold">
                    ₹{order.grandTotal}
                  </span>
                </p>
              </div>
              <div className="space-y-2">
                <p>
                  <span className="font-medium text-gray-700">
                    Coupon Discount:
                  </span>{" "}
                  ₹{order.couponDiscount || 0}
                </p>
                <p>
                  <span className="font-medium text-gray-700">
                    Combo Discount:
                  </span>{" "}
                  ₹{order.discountOnCombo || 0}
                </p>
                <p>
                  <span className="font-medium text-gray-700">Gift Cost:</span>{" "}
                  ₹{order.giftCost || 0}
                </p>
              </div>
              {order.shippingAddress && (
                <div className="space-y-1">
                  <p className="font-medium text-gray-700">
                    Shipping Address
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    {order.shippingAddress.street}, {order.shippingAddress.city}
                    , {order.shippingAddress.state},{" "}
                    {order.shippingAddress.country} -{" "}
                    {order.shippingAddress.pincode}
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserOrders;

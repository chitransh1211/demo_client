import React, { useContext, Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AuthContext } from "./context/AuthContext";
import { useScrollToNavbar } from "./ecommerceComponents/ScrollToTop.jsx";
import Loader from "./ecommerceComponents/CartLoader.jsx";
import Layout from "./MainLayout.jsx"; // IMPORTANT: eager load for instant navbar/header

// // Light fallback skeleton
// const PageSkeleton = () => (
//   <div className="animate-pulse p-6">
//     <div className="h-10 w-1/2 bg-gray-300 rounded mb-3"></div>
//     <div className="h-6 w-3/4 bg-gray-300 rounded"></div>
//   </div>
// );

// 🔥 ProtectedRoute for auth-only pages
const ProtectedRoute = ({ children }) => {
  const { user, authLoading } = useContext(AuthContext);

  if (authLoading) return <Loader />;

  return user ? children : <Navigate to="/" replace />;
};

// ------------------------------------------------
// Lazy imports grouped by importance
// ------------------------------------------------

// High-traffic pages
const Index = lazy(() => import("./ecommerceComponents/homepage/Index"));
const ProductPage = lazy(() =>
  import("./ecommerceComponents/homepage/product/ProductPage.jsx")
);
const CategoryPage = lazy(() =>
  import("./ecommerceComponents/homepage/CategoryPage.jsx")
);

// Static pages
const About = lazy(() => import("./ecommerceComponents/About.jsx"));
const RefundsCancellation = lazy(() =>
  import("./ecommerceComponents/RefundsCancellation.jsx")
);
const Privacy = lazy(() => import("./ecommerceComponents/Privacy.jsx"));
const TNC = lazy(() => import("./ecommerceComponents/TNC.jsx"));
const ShippingPolicy = lazy(() =>
  import("./ecommerceComponents/ShippingPolicy.jsx")
);

// Auth-only pages
const CartPage = lazy(() => import("./ecommerceComponents/cart/cartPage.jsx"));
const OrderDetails = lazy(() =>
  import("./ecommerceComponents/OrderDetails.jsx")
);
const UserOrders = lazy(() =>
  import("./ecommerceComponents/UserOrders.jsx")
);
const ProfileAndOrders = lazy(() =>
  import("./ecommerceComponents/ProfileAndOrders.jsx")
);

// ------------------------------------------------
// Main Route Component
// ------------------------------------------------

function AppRoutes() {
  useScrollToNavbar();

  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/" element={<Layout />}>
          {/* Public Pages */}
          <Route index element={<Index />} />
          <Route path="product/:productId" element={<ProductPage />} />
          <Route path="category/:categoryId" element={<CategoryPage />} />
          <Route path="contact-us" element={<About />} />
          <Route path="refunds-and-cancellation" element={<RefundsCancellation />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="t&c" element={<TNC />} />
          <Route path="shipping-policy" element={<ShippingPolicy />} />

          {/* Protected Pages */}
          <Route
            path="checkout"
            element={
              <ProtectedRoute>
                <CartPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="profile"
            element={
              <ProtectedRoute>
                <ProfileAndOrders />
              </ProtectedRoute>
            }
          />

          <Route
            path="order-details/:id"
            element={
              <ProtectedRoute>
                <OrderDetails />
              </ProtectedRoute>
            }
          />

          <Route
            path="user-orders"
            element={
              <ProtectedRoute>
                <UserOrders />
              </ProtectedRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default AppRoutes;

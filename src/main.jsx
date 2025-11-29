import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "primereact/resources/themes/lara-light-blue/theme.css"; // Or any other theme
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import "./index.css";
import { AuthProvider } from "./context/AuthContext.jsx";
import { BrowserRouter } from "react-router-dom";
import { AppConfigProvider } from "./context/AppConfigContext.jsx";
import { ProductProvider } from "./context/ProductContext.jsx";
import { CategoryProvider } from "./context/CategoryContext.jsx";
import { CartProvider } from "./context/CartContext.jsx";
import { CouponProvider } from "./context/CouponContext.jsx";


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <AppConfigProvider>
          <ProductProvider>
            <CategoryProvider>
              <CartProvider>
                <CouponProvider>
                  <App />
                </CouponProvider>
              </CartProvider>
            </CategoryProvider>
          </ProductProvider>
        </AppConfigProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);

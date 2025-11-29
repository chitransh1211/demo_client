import React, { createContext, useContext, useState, useEffect } from "react";
import {
  addNewProduct,
  listProducts,
  getFilteredProducts,
  getFeaturedProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  toggleProductStatus,
  toggleIsGift,
  toggleIsSubscribed,
  getProductByIds,
} from "../services/ecommerceServices/product.service.js";

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [centralSearchQuery, setCentralSearchQuery] = useState("");

  const [pageInfo, setPageInfo] = useState({
    page: 1,
    totalPages: 1,
    total: 0,
  });

  const fetchProducts = async (page = 1, limit = 30) => {
    setLoading(true);
    try {
      const data = await listProducts(page, limit);
      console.log(data.data.data);
      setProducts(data.data.data.products);
      setPageInfo({
        page: data.data.data.page,
        totalPages: data.data.data.totalPages,
      });
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setLoading(false);
    }
  };

  // === 2. Fetch featured products
  const fetchFeaturedProducts = async () => {
    setLoading(true);
    try {
      const data = await getFeaturedProducts();
      setFeaturedProducts(data.data || data);
    } catch (error) {
      console.error("Failed to fetch featured products:", error);
    } finally {
      setLoading(false);
    }
  };

  // === 3. Add new product
  const createProduct = async (productData) => {
    try {
      const newProduct = await addNewProduct(
        productData.name,
        productData.description,
        productData.price,
        productData.discount,
        productData.category,
        productData.brand,
        productData.images,
        productData.stock,
        productData.isFeatured,
        productData.isActive
      );
      return newProduct;
    } catch (error) {
      console.error("Failed to add product:", error);
      throw error;
    }
  };

  // === 4. Filter products
  const filterProducts = async (filters) => {
    console.log(filters);
    console.log(filters.search);
    try {
      const data = await getFilteredProducts(
        filters.category,
        filters.brand,
        filters.minPrice,
        filters.maxPrice,
        filters.isFeatured,
        filters.search,
        filters.page,
        filters.limit
      );
      return data;
    } catch (error) {
      console.error("Failed to filter products:", error);
      throw error;
    }
  };

  // === 5. Get product by ID
  const fetchProductById = async (id) => {
    try {
      const product = await getProductById(id);
      return product;
    } catch (error) {
      console.error("Failed to get product by ID:", error);
      throw error;
    }
  };
  const fetchProductByIds = async (ids) => {
    try {
      const product = await getProductByIds(ids);
      return product;
    } catch (error) {
      console.error("Failed to get product by their IDs:", error);
      throw error;
    }
  };
  // === 6. Update product
  const editProduct = async (id, updateData) => {
    try {
      const updatedProduct = await updateProduct(id, updateData);
      return updatedProduct;
    } catch (error) {
      console.error("Failed to update product:", error);
      throw error;
    }
  };
  const toggleGift = async (userId, productId, isGift) => {
    try {
      console.log(userId);
      console.log(productId);
      console.log(isGift);

      const response = await toggleIsGift(userId, productId, isGift);
      return response;
    } catch (error) {
      console.error("Failed to toggle product status:", error);
      throw error;
    }
  };
  const toggleSubscribed = async (userId, productId, isSubscribed) => {
    try {
      const response = await toggleIsSubscribed(
        userId,
        productId,
        isSubscribed
      );
      return response;
    } catch (error) {
      console.error("Failed to toggle product status:", error);
      throw error;
    }
  };

  // === 7. Delete product
  const removeProduct = async (id) => {
    try {
      const deleted = await deleteProduct(id);
      return deleted;
    } catch (error) {
      console.error("Failed to delete product:", error);
      throw error;
    }
  };

  // === 8. Toggle product status (isActive)
  const changeProductStatus = async (id, isActive) => {
    try {
      const result = await toggleProductStatus(id, isActive);
      return result;
    } catch (error) {
      console.error("Failed to toggle product status:", error);
      throw error;
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchFeaturedProducts();
  }, []);

  return (
    <ProductContext.Provider
      value={{
        products,
        featuredProducts,
        loading,
        pageInfo,
        setProducts,
        centralSearchQuery,
        setCentralSearchQuery,
        fetchProducts,
        fetchFeaturedProducts,
        createProduct,
        filterProducts,
        fetchProductById,
        editProduct,
        removeProduct,

        changeProductStatus,
        toggleGift,
        toggleSubscribed,
        fetchProductByIds,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProductContext = () => useContext(ProductContext);

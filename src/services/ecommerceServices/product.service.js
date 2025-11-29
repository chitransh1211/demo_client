import axios from "../../utils/axiosConfig.js";

export const addNewProduct = async (
  name,
  description,
  price,
  discount,
  category,
  brand,
  images,
  stock,
  isFeatured,
  isActive
) => {
  try {
    const response = await axios.post(`/product/add`, {
      name,
      description,
      price,
      discount,
      category,
      brand,
      images,
      stock,
      isFeatured,
      isActive,
    });
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Add New Product");
  }
};

export const listProducts = async (page, limit) => {
  try {
    const response = await axios.get(`/product/list`, { page, limit });
    return response;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Get Products listing");
  }
};

export const getFilteredProducts = async (
  category,
  brand,
  minPrice,
  maxPrice,
  isFeatured,
  search,
  page,
  limit
) => {
  try {
    console.log(category);
    console.log(search);
    console.log(brand);
    const response = await axios.post(`/product/filters`, {
      category,
      brand,
      minPrice,
      maxPrice,
      isFeatured,
      search,
      page,
      limit,
    });
    return response;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Get Filtered products");
  }
};

export const getFeaturedProducts = async () => {
  try {
    const response = await axios.get(`/product/featured`, {});
    return response.data;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Get Featured Products");
  }
};
export const getProductById = async (id) => {
  try {
    const response = await axios.get(`/product/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Get Product By ID");
  }
};
export const getProductByIds = async (ids) => {
  try {
    const response = await axios.post(`/product/getAll`, {ids});
    return response.data;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Get Products By their IDs");
  }
};
export const toggleIsGift = async (id, checked) => {
  try {
    const response = await axios.patch(`/product/${id}/is-gift`, { checked });
    return response.data;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to toggle gift status");
  }
};
export const toggleIsSubscribed = async (id, checked) => {
  try {
    const response = await axios.patch(`/product/${id}/is-subscribed`, { checked });
    return response.data;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to toggle Subscribed status");
  }
};
export const updateProduct = async (id, update) => {
  try {
    const response = await axios.put(`/product/update/${id}`, { update });
    return response.data;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Update Product");
  }
};
export const deleteProduct = async (id) => {
  try {
    const response = await axios.delete(`/product/delete/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Delete Product");
  }
};
export const toggleProductStatus = async (id, isActive) => {
  try {
    const response = await axios.patch(`/product/status/${id}`, { isActive });
    return response.data;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Update product Status");
  }
};

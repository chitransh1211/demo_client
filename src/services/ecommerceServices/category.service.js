import axios from "../../utils/axiosConfig.js";


export const addNewCategory = async (name, description, image) => {
  try {
    const response = await axios.post(`/category/add`, {name, description, image});
    console.log(response.data)
    return response.data
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Add New Category");
  }
};


export const getAllCategories = async () => {
  try {
    const response = await axios.get(`/category/all`);
    return response;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Get Categories");
  }
};


export const getCategoryById = async (id) => {
  try {
    const response = await axios.get(`/category/${id}`);
    return response;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Get Category by ID");
  }
};


export const updateCategory = async (id, name, description, image) => {
  try {
    const response = await axios.put(`/category/update/${id}`, {name, description, image});
    return response.data;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Update Category");
  }
};
export const deleteCategory = async (id) => {
  try {
    const response = await axios.delete(`/category/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Delete Category");
  }
};

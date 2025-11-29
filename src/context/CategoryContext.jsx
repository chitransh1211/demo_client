import React, { createContext, useContext, useState, useEffect } from "react";
import {
  addNewCategory as addNewCategoryService,
  getAllCategories as getAllCategoriesService,
  getCategoryById as getCategoryByIdService,
  updateCategory as updateCategoryService,
  deleteCategory as deleteCategoryService,
} from "../services/ecommerceServices/category.service";

const CategoryContext = createContext();

export const CategoryProvider = ({ children }) => {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const resetStatus = () => {
    setSuccess("");
    setError("");
  };

  const addNewCategory = async (name, description, image) => {
    resetStatus();
    setLoading(true);
    try {
      const data = await addNewCategoryService(name, description, image);
      setCategories((prev) => [...prev, data]);
      setSuccess("Category added successfully.");
    } catch (err) {
      setError(err.message || "Failed to add category.");
    } finally {
      setLoading(false);
    }
  };

  const getAllCategories = async () => {
    resetStatus();
    setLoading(true);
    try {
      const { data } = await getAllCategoriesService();
      setCategories(data);
    } catch (err) {
      setError(err.message || "Failed to fetch categories.");
    } finally {
      setLoading(false);
    }
  };

  const getCategoryById = async (id) => {
    resetStatus();
    setLoading(true);
    try {
      const { data } = await getCategoryByIdService(id);
      setSelectedCategory(data);
    } catch (err) {
      setError(err.message || "Failed to fetch category.");
    } finally {
      setLoading(false);
    }
  };

  const updateCategory = async (id, name, description, image) => {
    resetStatus();
    setLoading(true);
    try {
      const updatedData = await updateCategoryService(id, name, description, image);
      setCategories((prev) =>
        prev.map((cat) => (cat._id === id ? updatedData : cat))
      );
      setSuccess("Category updated successfully.");
    } catch (err) {
      setError(err.message || "Failed to update category.");
    } finally {
      setLoading(false);
    }
  };

  const deleteCategory = async (id) => {
    resetStatus();
    setLoading(true);
    try {
      await deleteCategoryService(id);
      setCategories((prev) => prev.filter((cat) => cat._id !== id));
      setSuccess("Category deleted successfully.");
    } catch (err) {
      setError(err.message || "Failed to delete category.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllCategories(); // Automatically fetch categories on mount
  }, []);

  return (
    <CategoryContext.Provider
      value={{
        categories,
        selectedCategory,
        loading,
        success,
        error,
        addNewCategory,
        getAllCategories,
        getCategoryById,
        updateCategory,
        deleteCategory,
      }}
    >
      {children}
    </CategoryContext.Provider>
  );
};

export const useCategory = () => useContext(CategoryContext);

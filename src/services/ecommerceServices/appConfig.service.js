import axios from "axios";

const ENV = "prod";

const BASE_URLS = {
  local: "http://192.168.1.2:3001/api/admin/v1",
  prod: "https://demo-ecommerce-l26z.onrender.com//api/admin/v1",
};

const api = axios.create({
  baseURL: BASE_URLS[ENV],
  withCredentials: true,
});

export const getAppConfig = async () => {
  try {
    const response = await api.get(`/app`);
    return response.data;
  } catch (error) {
    console.error("Get Config Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Get Application Configurations");
  }
};

export const updateAppConfig = async (id, miniNavContent, logo, gridLayout, banner) => {
  try {
    const response = await api.put(`/app/${id}`, { miniNavContent, logo, gridLayout, banner });
    return response.data;
  } catch (error) {
    console.error("Update Config Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Update Application Configurations");
  }
};

export const addAppConfig = async (miniNavContent, logo, gridLayout, banner) => {
  try {
    const response = await api.post(`/app`, { miniNavContent, logo, gridLayout, banner });
    return response.data;
  } catch (error) {
    console.error("Add Config Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Add Application Configurations");
  }
};

export const deleteAppConfig = async (id) => {
  try {
    const response = await api.delete(`/app/${id}`);
    return response.data;
  } catch (error) {
    console.error("Delete Config Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to Delete Application Configurations");
  }
};

import axios from "../../utils/axiosConfig.js";

// Login API
export const login = async (phone, password) => {
  try {
    const response = await axios.post(`/user/login`, { phone, password });
    console.log(response.data)
    return response.data
  } catch (error) {
    console.error("Login Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to login");
  }
};



export const register = async (usersData) => {
  try {
    // Send payload as is (not wrapped)
    const response = await axios.post(`/user/register`, usersData);
    return {
      success: true,
      data: response.data,
      status: response.status,
    };
  } catch (error) {
    // Extract relevant error info
    const errorMessage =
      error.response?.data?.message || // backend error message
      error.response?.data?.error ||   // alternative backend key
      error.message ||                 // axios/network message
      "Something went wrong during registration";

    return {
      success: false,
      error: errorMessage,
      status: error.response?.status || 500,
    };
  }
};


// Update User API
export const updateUser = async (id, name, email, phone, isAdmin, address) => {
  try {
    const response = await axios.put(`/user/update-user/${id}`, { name, email, phone,  isAdmin, address });
    return response;
  } catch (error) {
    console.error("Update User Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to update user");
  }
};

// Fetch All Users API
export const fetchAllUsers = async () => {
  try {
    const response = await axios.get(`/user/fetch-Users`);
    return response.data;
  } catch (error) {
    console.error("Fetch Users Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to fetch users");
  }
};

// Verify Token API
export const verifyToken = async () => {
  try {
    const response = await axios.get(`/user/verify-user`);
    return response;
  } catch (error) {
    console.error("Token Verification Error:", error.response?.data || error.message);
    throw error.response?.data || new Error("Failed to verify token");
  }
};

import { createContext, useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  login,
  register,
  verifyToken,
  fetchAllUsers,
  updateUser,
} from "../services/authServices/auth.service.js";

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState({});
  const [users, setUsers] = useState([]);
  // Loading states for each action:
  const [authLoading, setAuthLoading] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [registerLoading, setRegisterLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [logoutLoading, setLogoutLoading] = useState(false);
  const [usersLoading, setUsersLoading] = useState(false);

  const [updateSuccessMsg, setUpdateSuccessMsg] = useState("");
  const [updateErrorMsg, setUpdateErrorMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const navigate = useNavigate();

  useEffect(() => {

    const checkUserLoggedIn = async () => {
      setAuthLoading(true);
      try {
        const storedUser = localStorage.getItem("user");
        if (storedUser) setUser(JSON.parse(storedUser));
        const response = await verifyToken(); 
        if (response && response.data) {
          console.log("User verified:", response.data.data);
          setUser(response.data.data);
          localStorage.setItem("user", JSON.stringify(response.data.data));
        } else {
          throw new Error("Invalid response from server");
        }
      } catch (error) {
        setUser(null);
        localStorage.removeItem("user");
        localStorage.removeItem("accessToken");
        
      } finally {
        setAuthLoading(false);
      }
    };
    checkUserLoggedIn();
  }, []);

  const allUsers = useCallback(async () => {
    setUsersLoading(true);
    try {
      const response = await fetchAllUsers();
      if (response.data.length !== 0) {
        setUsers(response.data);
        setSuccessMsg("All Users Fetched Successfully");
      }
    } catch (error) {
      setUsers([]);
    } finally {
      setUsersLoading(false);
    }
  }, []);

  const loginUser = async (phone, password) => {
    setLoginLoading(true);
    try {
      const response = await login(phone, password);
      if (
        !response ||
        !response.data ||
        !response.data.user ||
        !response.data.accessToken
      ) {
        throw new Error("Invalid response data");
      }
      setUser(response.data.user);
      localStorage.setItem("accessToken", response.data.accessToken);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      setSuccessMsg("Login Successful");
      await allUsers();
      navigate(response.data.user ? "/visitor-log" : "/testing1");
    } catch (error) {
      setErrorMsg("Login Failed: Check Your Phone or Password");
    } finally {
      setLoginLoading(false);
    }
  };

  const registerUser = async (formData) => {
    setRegisterLoading(true);
    setSuccessMsg("");
    setErrorMsg("");
    try {
      const res = await register(formData);
      if (!res || !res.data) throw new Error("Invalid response data");
      setSuccessMsg("Registration successful!");
      return res.data; // createdUser
    } catch (error) {
      setErrorMsg(error?.response?.data?.message || "Registration failed. Try again.");
      throw error;
    } finally {
      setRegisterLoading(false);
    }
  };

  const updateLoggedInUser = async (updatedUserData) => {
    setUpdateLoading(true);
    try {
      const { id, name, email, phone, isAdmin, address } = updatedUserData;
      const response = await updateUser(
        id, name, email, phone, isAdmin, address
      );
          console.log(response);
      if (!response || !response.data) {
        throw new Error("Invalid response data");
      }
  
     setUser(response.data.data.user);
      localStorage.setItem("user", JSON.stringify(response.data.data.user));
      await allUsers();
      setUpdateSuccessMsg("Profile updated successfully!");
    } catch (error) {
      setUpdateErrorMsg("Update failed. Try again.");
    } finally {
      setUpdateLoading(false);
    }
  };

  const logoutUser = async () => {
    setLogoutLoading(true);
    setUser(null);
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
    setLogoutLoading(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        users,
        loginUser,
        logoutUser,
        registerUser,
        updateLoggedInUser,
        allUsers,
        // Export all loading states for aggregation in App.jsx!
        authLoading,
        loginLoading,
        registerLoading,
        updateLoading,
        logoutLoading,
        usersLoading,
        updateErrorMsg,
        updateSuccessMsg,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export { AuthProvider, AuthContext };

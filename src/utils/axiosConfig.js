import axios from "axios";

const ENV = "prod";

const BASE_URLS = {
  local: "http://192.168.1.2:3001/api/v1",
  prod: "https://demo-ecommerce-l26z.onrender.com//api/v1",
};

const instance = axios.create({
  baseURL: BASE_URLS[ENV],
  withCredentials: true,
});

instance.interceptors.request.use(
  async (config) => {
    const accessToken = localStorage.getItem("accessToken");
    if (accessToken) {
      config.headers["Authorization"] = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default instance;

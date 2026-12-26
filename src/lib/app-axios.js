import axios from "axios";
import { API_URL, BASE_URL } from "../constants/app-urls";
import { ECommerce_Auth_Token } from "../constants/storageNames";
import toast from "react-hot-toast";

export const apiClient = axios.create({
  baseURL: API_URL,
});
export const baseClient = axios.create({
  baseURL: BASE_URL,
});

apiClient.interceptors.request.use(
  (config) => {
    console.log("configggggg", config);
    const token = localStorage.getItem(ECommerce_Auth_Token);
    if (token) {
      config.headers["Authorization"] = "Bearer " + token;
    }
    config.headers["Content-Type"] = "application/json";
    config.headers["Logichub-content"] = "Welcome to logichub";
    return config;
  },
  (error) => {
    return Promise.reject("Something is wrong on client");
  },
);

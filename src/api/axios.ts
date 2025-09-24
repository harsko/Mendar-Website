import axios from "axios";
import i18n from "../i18n/i18n";
export const apiUrl = (import.meta as any).env.VITE_BASEURL;
export const Axios = axios.create({
  baseURL: apiUrl,
  
});

Axios.interceptors.request.use(
  (config) => {
    const currentLanguage = i18n.language; 
    config.headers["lang"] = currentLanguage;
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

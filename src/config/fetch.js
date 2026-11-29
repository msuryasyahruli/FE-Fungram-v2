import axios from "axios";
import {
  clearStorage,
  getRefreshToken,
  getToken,
  isTokenValid,
  setAuthTokens,
} from "./storage";

const RAW_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.VITE_API_KEY ||
  import.meta.env.REACT_APP_API_KEY ||
  ""
).replace(/\/+$/, "");

export const BASE_URL = RAW_BASE_URL.endsWith("/api/v1")
  ? RAW_BASE_URL
  : `${RAW_BASE_URL}/api/v1`;

const TOKEN_EXPIRED_PATTERN = /token expired/i;
const TOKEN_INVALID_PATTERN = /token invalid|server need token|unauthorized/i;

export const isTokenExpiredError = (message = "") =>
  TOKEN_EXPIRED_PATTERN.test(message);

export const isAuthInvalidError = (status, message = "") =>
  status === 401 ||
  TOKEN_EXPIRED_PATTERN.test(message) ||
  TOKEN_INVALID_PATTERN.test(message);

const apiClient = axios.create();
let refreshPromise = null;

apiClient.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (typeof FormData !== "undefined" && config.data instanceof FormData) {
      delete config.headers["Content-Type"];
    } else {
      config.headers["Content-Type"] = "application/json";
    }

    return config;
  },
  (error) => Promise.reject(error),
);

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;
    const message = error.response?.data?.message || "";
    const url = originalRequest?.url || "";
    const isAuthEndpoint = /\/auth\/(login|register|refreshToken)/.test(url);

    if (!originalRequest || originalRequest._retry || isAuthEndpoint) {
      return Promise.reject(error);
    }

    const isExpired = isTokenExpiredError(message);
    const isInvalid = isAuthInvalidError(status, message);

    if (isExpired || isInvalid) {
      const refreshToken = getRefreshToken();
      if (isExpired && isTokenValid(refreshToken)) {
        originalRequest._retry = true;
        try {
          if (!refreshPromise) {
            refreshPromise = axios
              .post(`${BASE_URL}/auth/refreshToken`, { refreshToken })
              .then((res) => {
                const tokens = res.data?.data;
                if (!tokens?.token) {
                  throw new Error("Invalid refresh response");
                }
                setAuthTokens(tokens);
                return tokens.token;
              })
              .finally(() => {
                refreshPromise = null;
              });
          }
          const newToken = await refreshPromise;
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return apiClient(originalRequest);
        } catch (refreshError) {
          clearStorage();
          return Promise.reject(refreshError);
        }
      }

      clearStorage();
    }

    return Promise.reject(error);
  },
);

export default apiClient;

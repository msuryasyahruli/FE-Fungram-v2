import fetch, { BASE_URL, isAuthInvalidError } from "../../fetch";
import { clearStorage, getRefreshToken, setStorage } from "../../storage";
import Toast from "../../toast";
import { USER_TYPES } from "../actionTypes";
import { runMutation } from "./requestHelper";

export const loginUser = async (payload) => {
  const url = `${BASE_URL}/auth/login`;
  try {
    const { data } = await fetch.post(url, payload);
    if (data.statusCode === 201) {
      setStorage(data.data);
      Toast.fire({
        icon: "success",
        title: data.message || "Login successful",
      });
      return data;
    }
    Toast.fire({
      icon: "warning",
      title: data.message || "Login failed",
    });
    return data;
  } catch (error) {
    const message = error.response?.data?.message || "Server error!";
    Toast.fire({
      icon: error.response?.status < 500 ? "info" : "error",
      title: message,
    });
    throw error;
  }
};

export const registerUser = async (payload) => {
  const url = `${BASE_URL}/auth/register`;
  try {
    const { data } = await fetch.post(url, payload);
    if (data.statusCode === 201) {
      Toast.fire({
        icon: "success",
        title: data.message || "User registered successfully",
      });
      return data;
    }
    Toast.fire({
      icon: "warning",
      title: data.message || "Registration failed",
    });
    return data;
  } catch (error) {
    const message = error.response?.data?.message || "Server error!";
    Toast.fire({
      icon: error.response?.status < 500 ? "info" : "error",
      title: message,
    });
    throw error;
  }
};

export const getUser = (nick) => {
  const isViewer = Boolean(nick);
  const loadingType = isViewer
    ? USER_TYPES.GET_VIEWER_USER_LOADING
    : USER_TYPES.GET_USER_LOADING;
  const successType = isViewer
    ? USER_TYPES.GET_VIEWER_USER
    : USER_TYPES.GET_USER;
  const failedType = isViewer
    ? USER_TYPES.GET_VIEWER_USER_FAILED
    : USER_TYPES.GET_USER_FAILED;

  return async (dispatch) => {
    dispatch({ type: loadingType });
    const url = isViewer ? `${BASE_URL}/user/${nick}` : `${BASE_URL}/user/me`;

    try {
      const { data } = await fetch.get(url);
      if (data.statusCode === 200) {
        const userPayload = Array.isArray(data.data)
          ? data.data[0] || {}
          : data.data || {};
        dispatch({ type: successType, payload: userPayload });
      } else {
        const message = data.message || "Unable to retrieve user profile";
        dispatch({ type: failedType, payload: message });
        Toast.fire({
          icon: "error",
          title: message,
        });
      }
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Unable to retrieve user profile";
      dispatch({ type: failedType, payload: message });

      if (!isViewer && isAuthInvalidError(error.response?.status, message)) {
        clearStorage();
      }
    }
  };
};

export const getAllUsers = () => {
  return async (dispatch) => {
    dispatch({ type: USER_TYPES.GET_ALL_USERS_LOADING });
    const url = `${BASE_URL}/user?p=all`;

    try {
      const { data } = await fetch.get(url);
      dispatch({
        type: USER_TYPES.GET_ALL_USERS,
        payload: data.data,
        meta: data.pagination,
      });
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      dispatch({ type: USER_TYPES.GET_ALL_USERS_FAILED, payload: message });
      Toast.fire({
        icon: "error",
        title: message,
      });
    }
  };
};

export const updateUser = (id, payload = {}, photoFile = null) => {
  let body = payload;
  if (photoFile) {
    const formData = new FormData();
    Object.entries(payload).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value);
      }
    });
    formData.append("user_photo", photoFile);
    body = formData;
  }

  return runMutation({
    request: () => fetch.put(`${BASE_URL}/user/${id}`, body),
    expectedStatus: 200,
    successMessage: "User updated successfully",
    warningMessage: "Unable to update user",
    mapSuccess: (data) => data.data,
    failureValue: null,
  });
};

export const toggleFollowUser = async (id) => {
  try {
    const { data } = await fetch.post(`${BASE_URL}/user/${id}/follow`);
    return data.statusCode === 200 ? data.data : null;
  } catch (error) {
    Toast.fire({
      icon: "error",
      title: error.response?.data?.message || "Unable to update follow status",
    });
    return null;
  }
};

export const fetchFollowers = async (id) => {
  try {
    const { data } = await fetch.get(`${BASE_URL}/user/${id}/followers`);
    return Array.isArray(data.data) ? data.data : [];
  } catch {
    return [];
  }
};

export const fetchFollowing = async (id) => {
  try {
    const { data } = await fetch.get(`${BASE_URL}/user/${id}/following`);
    return Array.isArray(data.data) ? data.data : [];
  } catch {
    return [];
  }
};

export const searchUsers = async (query) => {
  const trimmed = String(query || "").trim();
  if (!trimmed) return [];
  try {
    const { data } = await fetch.get(`${BASE_URL}/user/search`, {
      params: { q: trimmed, limit: 20 },
    });
    return Array.isArray(data.data) ? data.data : [];
  } catch {
    return [];
  }
};

export const logoutUser = async () => {
  const refreshToken = getRefreshToken();
  try {
    if (refreshToken) {
      await fetch.post(`${BASE_URL}/auth/logout`, { refreshToken });
    }
  } catch {
    // clear local session even if server revoke fails
  } finally {
    clearStorage();
  }
};

import fetch, { BASE_URL } from "../../fetch";
import Toast from "../../toast";
import { POST_TYPES } from "../actionTypes";
import { runMutation } from "./requestHelper";

export const fetchPaginatedPosts = async ({ page = 1, limit = 12 } = {}) => {
  const { data } = await fetch.get(`${BASE_URL}/post`, {
    params: { page, limit },
  });
  return {
    posts: Array.isArray(data.data) ? data.data : [],
    pagination: data.pagination || {},
  };
};

export const getPosts = (params) => {
  return async (dispatch) => {
    dispatch({ type: POST_TYPES.GET_ALL_POSTS_LOADING });
    const url = `${BASE_URL}/post`;

    try {
      const { data } = await fetch.get(url, { params });
      dispatch({
        type: POST_TYPES.GET_ALL_POSTS,
        payload: data.data,
        meta: data.pagination,
      });
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      dispatch({ type: POST_TYPES.GET_ALL_POSTS_FAILED, payload: message });
      Toast.fire({
        icon: "error",
        title: message,
      });
    }
  };
};

export const getDetailPost = (id) => {
  return async (dispatch) => {
    dispatch({ type: POST_TYPES.GET_DETAIL_POST_LOADING });
    const url = `${BASE_URL}/post/${id}`;

    try {
      const { data } = await fetch.get(url);
      const post = Array.isArray(data.data) ? data.data[0] : data.data;
      dispatch({ type: POST_TYPES.GET_DETAIL_POST, payload: post });
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      dispatch({ type: POST_TYPES.GET_DETAIL_POST_FAILED, payload: message });
      Toast.fire({
        icon: "error",
        title: message,
      });
    }
  };
};

export const getUserPosts = (userId) => {
  return async (dispatch) => {
    dispatch({ type: POST_TYPES.GET_USER_POSTS_LOADING });
    const url = `${BASE_URL}/post/user/${userId}`;

    try {
      const { data } = await fetch.get(url);
      dispatch({
        type: POST_TYPES.GET_USER_POSTS,
        payload: data.data,
        meta: data.pagination,
      });
    } catch (error) {
      if (error.response?.status === 404) {
        dispatch({ type: POST_TYPES.GET_USER_POSTS, payload: [], meta: {} });
        return;
      }
      const message = error.response?.data?.message || error.message;
      dispatch({ type: POST_TYPES.GET_USER_POSTS_FAILED, payload: message });
      Toast.fire({
        icon: "error",
        title: message,
      });
    }
  };
};

export const createPost = (payload, photos) => {
  const formData = new FormData();
  formData.append("post_captions", payload.post_captions || "");

  const files = Array.isArray(photos)
    ? photos
    : photos instanceof FileList
      ? Array.from(photos)
      : photos
        ? [photos]
        : [];
  files.forEach((file) => {
    formData.append("post_image", file);
  });

  return runMutation({
    request: () => fetch.post(`${BASE_URL}/post`, formData),
    expectedStatus: 201,
    successMessage: "Post created successfully",
    warningMessage: "Unable to create post",
  });
};

export const updatePost = (id, payload) =>
  runMutation({
    request: () => fetch.put(`${BASE_URL}/post/${id}`, payload),
    expectedStatus: 200,
    successMessage: "Post updated successfully",
    warningMessage: "Unable to update post",
  });

export const deletePost = (id) =>
  runMutation({
    request: () => fetch.delete(`${BASE_URL}/post/${id}`),
    expectedStatus: 200,
    successMessage: "Post deleted successfully",
    warningMessage: "Unable to delete post",
  });

export const toggleLikePost = async (id) => {
  try {
    const { data } = await fetch.post(`${BASE_URL}/post/${id}/like`);
    return data.statusCode === 200 ? data.data : null;
  } catch (error) {
    Toast.fire({
      icon: "error",
      title: error.response?.data?.message || "Unable to update like",
    });
    return null;
  }
};

export const toggleSavePost = async (id) => {
  try {
    const { data } = await fetch.post(`${BASE_URL}/post/${id}/save`);
    if (data.statusCode === 200) {
      Toast.fire({
        icon: "success",
        title: data.message || (data.data?.saved ? "Post saved" : "Removed from saved"),
      });
      return data.data;
    }
    return null;
  } catch (error) {
    Toast.fire({
      icon: "error",
      title: error.response?.data?.message || "Unable to update bookmark",
    });
    return null;
  }
};

export const fetchSavedPosts = async () => {
  try {
    const { data } = await fetch.get(`${BASE_URL}/post/saved/me`);
    return Array.isArray(data.data) ? data.data : [];
  } catch (error) {
    Toast.fire({
      icon: "error",
      title: error.response?.data?.message || "Unable to load saved posts",
    });
    return [];
  }
};

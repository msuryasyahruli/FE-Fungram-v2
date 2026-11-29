import fetch, { BASE_URL } from "../../fetch";
import Toast from "../../toast";
import { COMMENT_TYPES } from "../actionTypes";
import { runMutation } from "./requestHelper";

export const getComments = (postId) => {
  return async (dispatch) => {
    dispatch({ type: COMMENT_TYPES.GET_COMMENTS_LOADING });
    const url = `${BASE_URL}/comment/${postId}`;

    try {
      const { data } = await fetch.get(url);
      dispatch({
        type: COMMENT_TYPES.GET_COMMENTS,
        payload: data.data,
      });
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      dispatch({ type: COMMENT_TYPES.GET_COMMENTS_FAILED, payload: message });
      Toast.fire({
        icon: "error",
        title: message,
      });
    }
  };
};

export const createComment = (payload) =>
  runMutation({
    request: () => fetch.post(`${BASE_URL}/comment`, payload),
    expectedStatus: 201,
    successMessage: "Comment created successfully",
    warningMessage: "Unable to create comment",
    mapSuccess: (data) => data.data,
    failureValue: null,
  });

export const deleteComment = (id) =>
  runMutation({
    request: () => fetch.delete(`${BASE_URL}/comment/${id}`),
    expectedStatus: 200,
    successMessage: "Comment deleted successfully",
    warningMessage: "Unable to delete comment",
  });

import fetch, { BASE_URL } from "../../fetch";
import { STORY_TYPES } from "../actionTypes";
import { runMutation } from "./requestHelper";

export const getStories = () => {
  return async (dispatch) => {
    dispatch({ type: STORY_TYPES.GET_STORIES_LOADING });
    try {
      const { data } = await fetch.get(`${BASE_URL}/story`);
      dispatch({
        type: STORY_TYPES.GET_STORIES,
        payload: data.data,
      });
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      dispatch({ type: STORY_TYPES.GET_STORIES_FAILED, payload: message });
    }
  };
};

export const createStory = (photoFile, caption = "") => {
  const formData = new FormData();
  formData.append("story_image", photoFile);
  if (caption?.trim()) {
    formData.append("story_caption", caption.trim());
  }

  return runMutation({
    request: () => fetch.post(`${BASE_URL}/story`, formData),
    expectedStatus: 201,
    successMessage: "Story shared",
    warningMessage: "Unable to create story",
    mapSuccess: (data) => data.data,
    failureValue: null,
  });
};

export const deleteStory = (id) =>
  runMutation({
    request: () => fetch.delete(`${BASE_URL}/story/${id}`),
    expectedStatus: 200,
    successMessage: "Story deleted",
    warningMessage: "Unable to delete story",
  });

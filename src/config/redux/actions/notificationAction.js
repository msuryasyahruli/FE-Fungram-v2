import fetch, { BASE_URL } from "../../fetch";
import Toast from "../../toast";
import { NOTIFICATION_TYPES } from "../actionTypes";

export const getNotifications = (params = { page: 1, limit: 30 }) => {
  return async (dispatch) => {
    dispatch({ type: NOTIFICATION_TYPES.GET_NOTIFICATIONS_LOADING });
    try {
      const { data } = await fetch.get(`${BASE_URL}/notifications`, { params });
      dispatch({
        type: NOTIFICATION_TYPES.GET_NOTIFICATIONS,
        payload: data.data,
        meta: data.pagination,
      });
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      dispatch({
        type: NOTIFICATION_TYPES.GET_NOTIFICATIONS_FAILED,
        payload: message,
      });
    }
  };
};

export const markNotificationsRead = (ids = null) => {
  return async (dispatch) => {
    try {
      await fetch.patch(
        `${BASE_URL}/notifications/read`,
        Array.isArray(ids) && ids.length > 0 ? { ids } : {},
      );
      dispatch({
        type: NOTIFICATION_TYPES.MARK_NOTIFICATIONS_READ,
        payload: ids,
      });
      return true;
    } catch (error) {
      Toast.fire({
        icon: "error",
        title: error.response?.data?.message || "Unable to update notifications",
      });
      return false;
    }
  };
};

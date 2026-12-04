import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getNotifications } from "../actions/notificationAction";

export const useNotifications = (refetch) => {
  const dispatch = useDispatch();
  const { data, pagination, isLoading, isError } = useSelector(
    (s) => s.notification.notifications,
  );

  useEffect(() => {
    dispatch(getNotifications());
  }, [dispatch, refetch]);

  const items = data || [];
  const unreadCount = items.filter((n) => !n.read_at).length;

  return {
    notifications: items,
    unreadCount,
    pagination,
    isLoading,
    isError,
  };
};

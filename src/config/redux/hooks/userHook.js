import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllUsers, getUser } from "../actions/userAction";

export const useUser = (refetch, nick) => {
  const dispatch = useDispatch();
  const { data, isLoading, isError } = useSelector((s) =>
    nick ? s.user.viewerUser : s.user.user,
  );

  useEffect(() => {
    dispatch(getUser(nick));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refetch, nick]);

  return {
    data: data || {},
    isLoading,
    isError,
  };
};

export const useAllUsers = (refetch, { enabled = true } = {}) => {
  const dispatch = useDispatch();
  const { data, pagination, isLoading, isError } = useSelector(
    (s) => s.user.listUser
  );

  useEffect(() => {
    if (!enabled) return;
    dispatch(getAllUsers());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refetch, enabled]);

  return {
    data: data || [],
    pagination,
    isLoading,
    isError,
  };
};

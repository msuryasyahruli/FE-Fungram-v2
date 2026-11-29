import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getComments } from "../actions/commentAction";

export const useComments = (postId, refetch) => {
  const dispatch = useDispatch();
  const { data, isLoading, isError } = useSelector((s) => s.comment.comments);

  useEffect(() => {
    if (postId) {
      dispatch(getComments(postId));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [postId, refetch]);

  return {
    comments: data || [],
    isLoading,
    isError,
  };
};

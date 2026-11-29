import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getDetailPost,
  getPosts,
  getUserPosts,
} from "../actions/postAction";

export const usePosts = (params, refetch) => {
  const dispatch = useDispatch();
  const { data, pagination, isLoading, isError } = useSelector(
    (s) => s.post.posts
  );
  const serializedParams = JSON.stringify(params);

  useEffect(() => {
    dispatch(getPosts(params));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [serializedParams, refetch]);

  return {
    posts: data || [],
    pagination,
    isLoading,
    isError,
  };
};

export const useDetailPost = (id, refetch) => {
  const dispatch = useDispatch();
  const { data, isLoading, isError } = useSelector((s) => s.post.postDetail);

  useEffect(() => {
    if (id) {
      dispatch(getDetailPost(id));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, refetch]);

  return {
    postDetail: data,
    isLoading,
    isError,
  };
};

export const useUserPosts = (userId, refetch) => {
  const dispatch = useDispatch();
  const { data, pagination, isLoading, isError } = useSelector(
    (s) => s.post.userPosts
  );

  useEffect(() => {
    if (userId) {
      dispatch(getUserPosts(userId));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, refetch]);

  return {
    userPosts: data || [],
    pagination,
    isLoading,
    isError,
  };
};

export const usePaginatedPosts = (initialLimit = 5, step = 5) => {
  const dispatch = useDispatch();
  const { data, isLoading, isError, pagination } = useSelector(
    (s) => s.post.posts,
  );
  const [limit, setLimit] = useState(initialLimit);
  const [refetchKey, setRefetchKey] = useState(0);

  useEffect(() => {
    dispatch(getPosts({ page: 1, limit }));
  }, [dispatch, limit, refetchKey]);

  const items = data || [];
  const totalData = pagination?.totalData;
  const hasMore =
    typeof totalData === "number"
      ? items.length < totalData
      : items.length > 0 && items.length >= limit;

  const loadMore = () => {
    if (isLoading || !hasMore) return;
    setLimit((prev) => prev + step);
  };

  const retry = () => {
    setRefetchKey((n) => n + 1);
  };

  return {
    posts: items,
    isLoading: isLoading && items.length === 0,
    isError,
    pagination,
    hasMore,
    loadMore,
    retry,
  };
};

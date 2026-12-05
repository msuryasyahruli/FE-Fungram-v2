import { useCallback, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchPaginatedPosts,
  getDetailPost,
  getUserPosts,
} from "../actions/postAction";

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
    (s) => s.post.userPosts,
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

function mergePostsById(prev, incoming) {
  const seen = new Set(prev.map((p) => p.post_id));
  const next = [...prev];
  for (const item of incoming) {
    if (item?.post_id && seen.has(item.post_id)) continue;
    if (item?.post_id) seen.add(item.post_id);
    next.push(item);
  }
  return next;
}

export const usePaginatedPosts = (
  initialLimit = 5,
  _step,
  { fetchPage = fetchPaginatedPosts } = {},
) => {
  const [posts, setPosts] = useState([]);
  const [pagination, setPagination] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isError, setIsError] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  const pageRef = useRef(1);
  const fetchingRef = useRef(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const loadPage = useCallback(
    async (targetPage, replace = false) => {
      if (fetchingRef.current) return;
      fetchingRef.current = true;
      if (replace) {
        setIsLoading(true);
      } else {
        setIsLoadingMore(true);
      }
      setIsError(false);

      try {
        const res = await fetchPage({ page: targetPage, limit: initialLimit });
        if (!mountedRef.current) return;
        const incoming = Array.isArray(res?.posts) ? res.posts : [];
        const meta = res?.pagination || {};
        pageRef.current = targetPage;
        setPagination(meta);
        setPosts((prev) =>
          replace ? incoming : mergePostsById(prev, incoming),
        );
      } catch (error) {
        if (!mountedRef.current) return;
        const message =
          error?.response?.data?.message ||
          error?.message ||
          "Failed to load posts";
        setIsError(message);
      } finally {
        fetchingRef.current = false;
        if (mountedRef.current) {
          setIsLoading(false);
          setIsLoadingMore(false);
        }
      }
    },
    [fetchPage, initialLimit],
  );

  useEffect(() => {
    pageRef.current = 1;
    fetchingRef.current = false;
    loadPage(1, true);
  }, [loadPage, resetKey]);

  const totalData = pagination?.totalData;
  const totalPage = pagination?.totalPage;
  const hasMore =
    typeof totalPage === "number"
      ? pageRef.current < totalPage
      : typeof totalData === "number"
        ? posts.length < totalData
        : posts.length >= initialLimit;

  const loadMore = useCallback(() => {
    if (fetchingRef.current || isLoading || isLoadingMore || !hasMore) return;
    loadPage(pageRef.current + 1, false);
  }, [hasMore, isLoading, isLoadingMore, loadPage]);

  const retry = useCallback(() => {
    setResetKey((n) => n + 1);
  }, []);

  return {
    posts,
    isLoading: isLoading && posts.length === 0,
    isLoadingMore,
    isError,
    pagination,
    hasMore,
    loadMore,
    retry,
  };
};

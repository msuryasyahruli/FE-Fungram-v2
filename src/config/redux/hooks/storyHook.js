import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getStories } from "../actions/storyAction";

export const useStories = (refetch) => {
  const dispatch = useDispatch();
  const { data, isLoading, isError } = useSelector((s) => s.story.stories);

  useEffect(() => {
    dispatch(getStories());
  }, [dispatch, refetch]);

  return {
    stories: data || [],
    isLoading,
    isError,
  };
};

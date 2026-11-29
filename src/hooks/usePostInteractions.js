import { useEffect, useState } from "react";
import Toast from "../config/toast";
import {
  toggleLikePost,
  toggleSavePost,
} from "../config/redux/actions/postAction";

export const usePostInteractions = ({
  postId,
  initialLikesCount = 0,
  initialIsLiked = false,
  initialIsSaved = false,
}) => {
  const [likesCount, setLikesCount] = useState(Number(initialLikesCount) || 0);
  const [isLiked, setIsLiked] = useState(Boolean(initialIsLiked));
  const [isSaved, setIsSaved] = useState(Boolean(initialIsSaved));

  useEffect(() => {
    setLikesCount(Number(initialLikesCount) || 0);
    setIsLiked(Boolean(initialIsLiked));
    setIsSaved(Boolean(initialIsSaved));
  }, [postId, initialLikesCount, initialIsLiked, initialIsSaved]);

  const handleToggleLike = async () => {
    if (!postId) return;
    const prevLiked = isLiked;
    const prevCount = likesCount;
    setIsLiked(!prevLiked);
    setLikesCount(prevCount + (prevLiked ? -1 : 1));

    const res = await toggleLikePost(postId);
    if (res) {
      setIsLiked(Boolean(res.liked));
      setLikesCount(Number(res.likes_count) || 0);
    } else {
      setIsLiked(prevLiked);
      setLikesCount(prevCount);
    }
  };

  const handleToggleSave = async () => {
    if (!postId) return;
    const prevSaved = isSaved;
    setIsSaved(!prevSaved);

    const res = await toggleSavePost(postId);
    if (res) {
      setIsSaved(Boolean(res.saved));
    } else {
      setIsSaved(prevSaved);
    }
  };

  const handleSharePost = async () => {
    if (!postId) return;
    const url = `${window.location.origin}/p/${postId}`;
    try {
      await navigator.clipboard.writeText(url);
      Toast.fire({ icon: "success", title: "Post link copied" });
    } catch {
      Toast.fire({ icon: "info", title: url });
    }
  };

  return {
    likesCount,
    isLiked,
    isSaved,
    handleToggleLike,
    handleToggleSave,
    handleSharePost,
  };
};

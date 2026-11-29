import React, { useEffect, useState } from "react";
import {
  BsBookmark,
  BsBookmarkFill,
  BsChatLeftText,
  BsHeart,
  BsHeartFill,
  BsPatchCheckFill,
  BsShare,
} from "react-icons/bs";
import { Link, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import CarouselImg from "../../components/Carousel/CarouselImg";
import Button from "../../components/Button/Button";
import Avatar from "../../components/Avatar/Avatar";
import MenuPost from "../../components/Menu/MenuPost";
import Toast from "../../config/toast";
import { getUserNick } from "../../config/storage";
import {
  getPosts,
  toggleLikePost,
  toggleSavePost,
} from "../../config/redux/actions/postAction";

const formatRelativeTime = (value) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const diffSec = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));
  if (diffSec < 60) return "just now";
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 7) return `${diffDay}d`;
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
};

const Card = ({ post }) => {
  const location = useLocation();
  const dispatch = useDispatch();
  const isOwner = post.user_nickname === getUserNick();

  const [like, setLike] = useState(Number(post.likes_count) || 0);
  const [isLike, setIsLike] = useState(Boolean(post.is_liked));
  const [isSaved, setIsSaved] = useState(Boolean(post.is_saved));

  useEffect(() => {
    setLike(Number(post.likes_count) || 0);
    setIsLike(Boolean(post.is_liked));
    setIsSaved(Boolean(post.is_saved));
  }, [post.post_id, post.likes_count, post.is_liked, post.is_saved]);

  const images = post.post_images?.length
    ? post.post_images
    : post.post_image
      ? [post.post_image]
      : [];
  const timeLabel = formatRelativeTime(post.created_at);

  const onClickLike = async () => {
    const prevLiked = isLike;
    const prevCount = like;
    setIsLike(!prevLiked);
    setLike(prevCount + (prevLiked ? -1 : 1));

    const res = await toggleLikePost(post.post_id);
    if (res) {
      setIsLike(Boolean(res.liked));
      setLike(Number(res.likes_count) || 0);
    } else {
      setIsLike(prevLiked);
      setLike(prevCount);
    }
  };

  const handleShare = async () => {
    const url = `${window.location.origin}/p/${post.post_id}`;
    try {
      await navigator.clipboard.writeText(url);
      Toast.fire({ icon: "success", title: "Post link copied" });
    } catch {
      Toast.fire({ icon: "info", title: url });
    }
  };

  const handleToggleSave = async () => {
    const prevSaved = isSaved;
    setIsSaved(!prevSaved);
    const res = await toggleSavePost(post.post_id);
    if (res) {
      setIsSaved(Boolean(res.saved));
    } else {
      setIsSaved(prevSaved);
    }
  };

  return (
    <article className="py-3">
      <div className="flex pb-2 justify-between items-center 2sm:px-2">
        <Link
          to={`/${post.user_nickname}`}
          className="flex items-center min-w-0"
        >
          <Avatar
            src={post.user_photo}
            size="md"
            alt={post.user_nickname || "profilePic"}
          />
          <div className="px-2 min-w-0">
            <div className="flex items-center gap-1 font-semibold text-sm">
              <span className="truncate">{post.user_nickname}</span>
              {post.is_verified_badge && (
                <BsPatchCheckFill
                  className="flex-shrink-0 text-blue-500 text-xs"
                  aria-label="Verified"
                />
              )}
              {timeLabel && (
                <span className="font-normal text-xs text-gray-600 dark:text-gray-400">
                  · {timeLabel}
                </span>
              )}
            </div>
          </div>
        </Link>
        <div className="text-xl">
          <MenuPost
            id={post.post_id}
            isOwner={isOwner}
            onDeleted={() => dispatch(getPosts({ page: 1, limit: 5 }))}
          />
        </div>
      </div>

      {images.length > 0 && <CarouselImg images={images} />}

      <div className="flex justify-between text-2xl my-2 2sm:px-2">
        <div className="flex space-x-2">
          <Button
            variant="icon"
            aria-label={isLike ? "Unlike" : "Like"}
            className="hover:text-gray-500"
            onClick={onClickLike}
          >
            {isLike ? <BsHeartFill className="text-red-500" /> : <BsHeart />}
          </Button>
          <Button
            variant="icon"
            component={Link}
            to={`/p/${post.post_id}`}
            state={{ background: location }}
            aria-label="Comments"
            className="hover:text-gray-500"
          >
            <BsChatLeftText />
          </Button>
          <Button
            variant="icon"
            aria-label="Share post"
            className="hover:text-gray-500"
            onClick={handleShare}
          >
            <BsShare />
          </Button>
        </div>
        <div>
          <Button
            variant="icon"
            aria-label={isSaved ? "Remove bookmark" : "Bookmark post"}
            className="hover:text-gray-500"
            onClick={handleToggleSave}
          >
            {isSaved ? <BsBookmarkFill /> : <BsBookmark />}
          </Button>
        </div>
      </div>

      <div className="mb-3 space-y-1 text-sm 2sm:px-2">
        <p className="w-fit font-semibold">
          {like} {like === 1 ? "like" : "likes"}
        </p>
        {post.post_captions && (
          <p className="font-normal whitespace-pre-line break-words">
            <Link
              to={`/${post.user_nickname}`}
              className="leading-tight font-semibold hover:underline"
            >
              {post.user_nickname}{" "}
            </Link>
            {post.post_captions}
          </p>
        )}
        <Link
          to={`/p/${post.post_id}`}
          state={{ background: location }}
          className="inline-block font-normal text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
        >
          View all comments
        </Link>
      </div>
      <hr />
    </article>
  );
};

export default Card;

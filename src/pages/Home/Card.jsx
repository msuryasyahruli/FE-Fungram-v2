import React from "react";
import { FaCircleCheck, FaRegComment } from "react-icons/fa6";
import { Link, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import CarouselImg from "../../components/Carousel/CarouselImg";
import Button from "../../components/Button/Button";
import Avatar from "../../components/Avatar/Avatar";
import MenuPost from "../../components/Menu/MenuPost";
import PostActionBar from "../../components/PostActions/PostActionBar";
import { getUserNick } from "../../config/storage";
import { getPosts } from "../../config/redux/actions/postAction";
import { usePostInteractions } from "../../hooks/usePostInteractions";
import { formatRelativeTime } from "../../utils/formatTime";

const Card = ({ post, onDeleted }) => {
  const location = useLocation();
  const dispatch = useDispatch();
  const isOwner = post.user_nickname === getUserNick();

  const {
    likesCount,
    isLiked,
    isSaved,
    handleToggleLike,
    handleToggleSave,
    handleSharePost,
  } = usePostInteractions({
    postId: post.post_id,
    initialLikesCount: post.likes_count,
    initialIsLiked: post.is_liked,
    initialIsSaved: post.is_saved,
  });

  const images = post.post_images?.length
    ? post.post_images
    : post.post_image
      ? [post.post_image]
      : [];
  const timeLabel = formatRelativeTime(post.created_at);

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
                <FaCircleCheck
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
            onDeleted={onDeleted || (() => dispatch(getPosts({ page: 1, limit: 5 })))}
          />
        </div>
      </div>

      {images.length > 0 && (
        <div className="overflow-hidden minsm:rounded-lg minsm:border minsm:border-gray-200 dark:minsm:border-gray-800">
          <CarouselImg images={images} />
        </div>
      )}

      <PostActionBar
        isLiked={isLiked}
        isSaved={isSaved}
        onToggleLike={handleToggleLike}
        onToggleSave={handleToggleSave}
        onShare={handleSharePost}
        className="my-1.5 2sm:px-1"
        commentControl={
          <Button
            variant="icon"
            component={Link}
            to={`/p/${post.post_id}`}
            state={{ background: location }}
            aria-label="Comments"
            className="text-xl text-gray-900 transition-transform hover:text-gray-500 active:scale-95 dark:text-gray-100 dark:hover:text-gray-300"
          >
            <FaRegComment />
          </Button>
        }
      />

      <div className="mb-3 space-y-1 text-sm 2sm:px-2">
        <p className="w-fit font-semibold">
          {likesCount} {likesCount === 1 ? "like" : "likes"}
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

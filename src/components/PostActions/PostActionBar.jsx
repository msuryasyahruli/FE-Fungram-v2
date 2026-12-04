import React from "react";
import {
  FaBookmark,
  FaHeart,
  FaRegBookmark,
  FaRegHeart,
  FaRegPaperPlane,
} from "react-icons/fa6";
import classNames from "classnames";
import Button from "../Button/Button";

const ICON_BTN_CLASS =
  "text-xl text-gray-900 transition-transform hover:text-gray-500 active:scale-95 dark:text-gray-100 dark:hover:text-gray-300";

const PostActionBar = ({
  isLiked = false,
  isSaved = false,
  onToggleLike,
  onToggleSave,
  onShare,
  commentControl,
  className,
}) => (
  <div className={classNames("flex items-center justify-between", className)}>
    <div className="flex items-center gap-1 minmd:gap-2">
      <Button
        variant="icon"
        aria-label={isLiked ? "Unlike post" : "Like post"}
        onClick={onToggleLike}
        className={ICON_BTN_CLASS}
      >
        {isLiked ? <FaHeart className="text-[#ED4956]" /> : <FaRegHeart />}
      </Button>
      {commentControl}
      <Button
        variant="icon"
        aria-label="Share post"
        onClick={onShare}
        className={ICON_BTN_CLASS}
      >
        <FaRegPaperPlane />
      </Button>
    </div>
    <Button
      variant="icon"
      aria-label={isSaved ? "Remove bookmark" : "Bookmark post"}
      onClick={onToggleSave}
      className={ICON_BTN_CLASS}
    >
      {isSaved ? <FaBookmark /> : <FaRegBookmark />}
    </Button>
  </div>
);

export default PostActionBar;

import React from "react";
import { Link } from "react-router-dom";
import { FaCircleCheck } from "react-icons/fa6";
import Avatar from "../Avatar/Avatar";
import Button from "../Button/Button";

const UserRow = ({
  user,
  isFollowing,
  onToggleFollow,
  avatarSize = "md",
  showFollowButton = true,
  className = "py-2",
}) => (
  <div className={`flex items-center justify-between gap-3 ${className}`}>
    <Link
      to={`/${user.username}`}
      className="flex min-w-0 flex-1 items-center gap-2.5"
    >
      <Avatar
        src={user.avatar_url}
        size={avatarSize}
        alt={user.username || "profilePic"}
      />
      <div className="min-w-0">
        <p className="flex items-center gap-1 truncate text-sm font-semibold text-gray-900 dark:text-gray-100">
          <span className="truncate">{user.username}</span>
          {user.is_verified_badge && (
            <FaCircleCheck
              className="flex-shrink-0 text-xs text-blue-500"
              aria-label="Verified"
            />
          )}
        </p>
        {user.display_name && (
          <p className="truncate text-xs text-gray-600 dark:text-gray-400">
            {user.display_name}
          </p>
        )}
      </div>
    </Link>
    {showFollowButton && onToggleFollow && (
      <Button
        variant={isFollowing ? "secondary" : "ghost"}
        size="sm"
        className="flex-shrink-0"
        onClick={() => onToggleFollow(user)}
      >
        {isFollowing ? "Following" : "Follow"}
      </Button>
    )}
  </div>
);

export default UserRow;

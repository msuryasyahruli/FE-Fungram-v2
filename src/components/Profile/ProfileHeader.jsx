import React from "react";
import { FaArrowLeft, FaCircleCheck, FaGear } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import Avatar from "../Avatar/Avatar";
import Button from "../Button/Button";

const ProfileHeader = ({
  user = {},
  nickname,
  postCount = 0,
  followersCount = 0,
  followingCount = 0,
  isOwner = false,
  isLoading = false,
  isFollowing = false,
  onFollow,
  onMessage,
  isOpeningMessage = false,
  onOpenFollowers,
  onOpenFollowing,
}) => {
  const navigate = useNavigate();
  const displayNick = nickname || user.user_nickname;

  const openSettings = () => {
    navigate("/setting");
  };

  if (isLoading && !displayNick) {
    return (
      <div className="justify-center minsm:pb-8 animate-pulse">
        <div className="h-fit grid minsm:grid-cols-3 sm:flex p-4 gap-4 items-center">
          <div className="minmd:w-full flex justify-center minsm:col-span-1">
            <div className="w-36 h-36 sm:w-20 sm:h-20 rounded-full bg-gray-200 dark:bg-gray-800" />
          </div>
          <div className="minsm:col-span-2 flex-1 space-y-3">
            <div className="h-6 w-40 rounded bg-gray-200 dark:bg-gray-800" />
            <div className="flex gap-6">
              <div className="h-4 w-16 rounded bg-gray-200 dark:bg-gray-800" />
              <div className="h-4 w-20 rounded bg-gray-200 dark:bg-gray-800" />
              <div className="h-4 w-20 rounded bg-gray-200 dark:bg-gray-800" />
            </div>
            <div className="h-4 w-56 rounded bg-gray-200 dark:bg-gray-800" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="justify-center minsm:pb-8">
      <div className="sticky top-0 z-40 border-b border-gray-200 dark:border-gray-800 minmd:hidden w-full h-12 bg-white dark:bg-[#14171d] flex items-center justify-between px-2">
        {isOwner ? (
          <Button
            variant="icon"
            aria-label="Settings"
            className="p-2"
            onClick={openSettings}
          >
            <FaGear className="w-6 h-6" />
          </Button>
        ) : (
          <Button
            variant="icon"
            aria-label="Back"
            className="p-2"
            onClick={() => navigate(-1)}
          >
            <FaArrowLeft className="w-6 h-6" />
          </Button>
        )}
        <p className="font-semibold text-base flex items-center gap-1">
          {displayNick}
          {user.is_verified_badge && (
            <FaCircleCheck
              className="text-blue-500 text-sm"
              aria-label="Verified"
            />
          )}
        </p>
        <div className="w-10" />
      </div>

      <div className="h-fit grid minsm:grid-cols-3 sm:flex sm:items-center sm:gap-3 sm:px-4 sm:py-3">
        <div className="minmd:w-full h-fit flex flex-shrink-0 justify-center minsm:col-span-1">
          <Avatar
            src={user.user_photo}
            alt={displayNick || "profile"}
            onClick={isOwner ? openSettings : undefined}
            className={`!w-36 !h-36 sm:!w-20 sm:!h-20 ${
              isOwner ? "cursor-pointer" : ""
            }`}
          />
        </div>

        <div className="min-w-0 flex-1 minsm:col-span-2 items-center sm:flex">
          <div className="w-full min-w-0 flex flex-wrap items-center gap-3 py-1 sm:gap-2">
            <p className="text-xl flex min-w-0 items-center gap-1.5 sm:text-lg">
              <span className="truncate">{displayNick}</span>
              {user.is_verified_badge && (
                <FaCircleCheck
                  className="flex-shrink-0 text-blue-500 text-base"
                  aria-label="Verified"
                />
              )}
            </p>
            {isOwner ? (
              <Button
                variant="secondary"
                size="sm"
                onClick={openSettings}
              >
                Edit profile
              </Button>
            ) : (
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  variant={isFollowing ? "secondary" : "primary"}
                  size="sm"
                  onClick={onFollow}
                >
                  {isFollowing ? "Following" : "Follow"}
                </Button>
                {onMessage && (
                  <Button
                    variant="secondary"
                    size="sm"
                    loading={isOpeningMessage}
                    onClick={onMessage}
                  >
                    Message
                  </Button>
                )}
              </div>
            )}
          </div>

          <div className="sm:hidden">
            <div className="flex items-center gap-8 my-4">
              <p>
                <span className="font-semibold">{postCount}</span>{" "}
                {postCount === 1 ? "Post" : "Posts"}
              </p>
              <Button
                variant="ghost"
                size="sm"
                onClick={onOpenFollowers}
                sx={{ p: 0, color: "inherit", fontWeight: 400 }}
              >
                <span className="font-semibold mr-1">{followersCount}</span>
                Followers
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={onOpenFollowing}
                sx={{ p: 0, color: "inherit", fontWeight: 400 }}
              >
                <span className="font-semibold mr-1">{followingCount}</span>
                Following
              </Button>
            </div>
            <div>
              <p className="font-medium">{user.user_fullname}</p>
              <p className="whitespace-pre-line text-sm text-gray-700 dark:text-gray-300">
                {user.user_bio}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="minsm:hidden">
        <div className="px-4 pb-2">
          <p className="font-medium">{user.user_fullname}</p>
          <p className="whitespace-pre-line text-sm text-gray-700 dark:text-gray-300">
            {user.user_bio}
          </p>
        </div>
        <div className="grid grid-cols-3 py-2 border-y border-gray-200 dark:border-gray-800 text-center">
          <div className="flex flex-col items-center justify-center">
            <p className="font-semibold">{postCount}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              {postCount === 1 ? "Post" : "Posts"}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onOpenFollowers}
            sx={{
              flexDirection: "column",
              py: 0.5,
              color: "inherit",
              fontWeight: 400,
            }}
          >
            <span className="font-semibold">{followersCount}</span>
            <span className="text-xs text-gray-600 dark:text-gray-400">
              Followers
            </span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onOpenFollowing}
            sx={{
              flexDirection: "column",
              py: 0.5,
              color: "inherit",
              fontWeight: 400,
            }}
          >
            <span className="font-semibold">{followingCount}</span>
            <span className="text-xs text-gray-600 dark:text-gray-400">
              Following
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;

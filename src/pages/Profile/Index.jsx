import React, { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaRegBookmark, FaTableCells } from "react-icons/fa6";
import ProfileHeader from "../../components/Profile/ProfileHeader";
import PostGrid from "../../components/PostGrid/PostGrid";
import Button from "../../components/Button/Button";
import FollowListModal from "../../components/Modal/FollowListModal";
import { useUser, useUserPosts } from "../../config/redux/hooks";
import { fetchSavedPosts } from "../../config/redux/actions/postAction";
import {
  fetchFollowers,
  fetchFollowing,
  toggleFollowUser,
} from "../../config/redux/actions/userAction";
import { getUserId, getUserNick } from "../../config/storage";

const Index = () => {
  const { userNick } = useParams();
  const navigate = useNavigate();
  const currentUserNick = getUserNick();
  const isOwner = Boolean(
    userNick && currentUserNick && userNick === currentUserNick,
  );

  const [refetchKey, setRefetchKey] = useState(0);
  const [activeTab, setActiveTab] = useState("posts");
  const [savedPosts, setSavedPosts] = useState([]);
  const [savedLoading, setSavedLoading] = useState(false);

  const [isFollowing, setIsFollowing] = useState(false);
  const [followersCount, setFollowersCount] = useState(0);
  const [followModalType, setFollowModalType] = useState(null);

  const {
    data: user,
    isLoading: userLoading,
    isError: userError,
  } = useUser(refetchKey, isOwner ? undefined : userNick);

  const targetUserId = isOwner ? getUserId() : user?.user_id;
  const { userPosts: postByUser, isLoading: postsLoading } = useUserPosts(
    targetUserId,
    refetchKey,
  );

  useEffect(() => {
    setActiveTab("posts");
    setFollowModalType(null);
  }, [userNick]);

  useEffect(() => {
    setIsFollowing(Boolean(user?.is_following));
    setFollowersCount(Number(user?.followers_count) || 0);
  }, [user?.user_id, user?.is_following, user?.followers_count]);

  useEffect(() => {
    if (!isOwner || activeTab !== "saved") return undefined;
    let active = true;
    setSavedLoading(true);
    fetchSavedPosts()
      .then((list) => {
        if (active) setSavedPosts(list);
      })
      .finally(() => {
        if (active) setSavedLoading(false);
      });
    return () => {
      active = false;
    };
  }, [isOwner, activeTab]);

  const handleToggleFollow = async () => {
    if (!targetUserId || isOwner) return;
    const prevFollowing = isFollowing;
    const prevCount = followersCount;
    setIsFollowing(!prevFollowing);
    setFollowersCount(prevCount + (prevFollowing ? -1 : 1));

    const res = await toggleFollowUser(targetUserId);
    if (res) {
      setIsFollowing(Boolean(res.following));
      setFollowersCount(Number(res.followers_count) || 0);
    } else {
      setIsFollowing(prevFollowing);
      setFollowersCount(prevCount);
    }
  };

  const followListFetcher = useCallback(() => {
    if (!targetUserId || !followModalType) return Promise.resolve([]);
    return followModalType === "followers"
      ? fetchFollowers(targetUserId)
      : fetchFollowing(targetUserId);
  }, [targetUserId, followModalType]);

  if (!userLoading && userError) {
    return (
      <div className="flex min-h-svh w-full flex-col items-center justify-center gap-3 px-4 text-center">
        <p className="text-lg font-semibold text-gray-800 dark:text-gray-100">
          {isOwner ? "Failed to load profile" : "User not found"}
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {isOwner
            ? typeof userError === "string"
              ? userError
              : "Please check your connection and try again."
            : `The profile @${userNick} does not exist.`}
        </p>
        <div className="flex gap-2">
          {isOwner ? (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setRefetchKey((n) => n + 1)}
            >
              Try again
            </Button>
          ) : (
            <Button variant="secondary" size="sm" onClick={() => navigate(-1)}>
              Go back
            </Button>
          )}
        </div>
      </div>
    );
  }

  const posts = targetUserId ? postByUser : [];
  const followingCount = Number(user?.following_count) || 0;

  return (
    <div className="w-full minmd:py-8 justify-center flex">
      <div className="w-full max-w-[60rem] minmd:px-6">
        <ProfileHeader
          user={user}
          nickname={isOwner ? undefined : userNick}
          postCount={posts.length}
          followersCount={followersCount}
          followingCount={followingCount}
          isLoading={userLoading}
          isOwner={isOwner}
          isFollowing={isFollowing}
          onFollow={handleToggleFollow}
          onOpenFollowers={() => setFollowModalType("followers")}
          onOpenFollowing={() => setFollowModalType("following")}
        />
        <hr />

        {isOwner && (
          <div
            role="tablist"
            aria-label="Profile sections"
            className="flex justify-center gap-6 border-b border-gray-200 dark:border-gray-800"
          >
            <Button
              variant="ghost"
              size="sm"
              role="tab"
              aria-selected={activeTab === "posts"}
              leftIcon={<FaTableCells />}
              onClick={() => setActiveTab("posts")}
              sx={{
                borderRadius: 0,
                py: 1.5,
                color: activeTab === "posts" ? "#0095F6" : "inherit",
                borderBottom:
                  activeTab === "posts"
                    ? "2px solid #0095F6"
                    : "2px solid transparent",
              }}
            >
              Posts
            </Button>
            <Button
              variant="ghost"
              size="sm"
              role="tab"
              aria-selected={activeTab === "saved"}
              leftIcon={<FaRegBookmark />}
              onClick={() => setActiveTab("saved")}
              sx={{
                borderRadius: 0,
                py: 1.5,
                color: activeTab === "saved" ? "#0095F6" : "inherit",
                borderBottom:
                  activeTab === "saved"
                    ? "2px solid #0095F6"
                    : "2px solid transparent",
              }}
            >
              Saved
            </Button>
          </div>
        )}

        {activeTab === "saved" && isOwner ? (
          <PostGrid posts={savedPosts} isLoading={savedLoading} />
        ) : (
          <PostGrid posts={posts} isLoading={userLoading || postsLoading} />
        )}

        <FollowListModal
          open={Boolean(followModalType)}
          title={followModalType === "followers" ? "Followers" : "Following"}
          fetcher={followListFetcher}
          onClose={() => setFollowModalType(null)}
        />
      </div>
    </div>
  );
};

export default Index;

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { BsThreeDotsVertical } from "react-icons/bs";
import SuggestedSection from "../../components/Skeleton/SuggestedSection";
import Avatar from "../../components/Avatar/Avatar";
import Button from "../../components/Button/Button";
import { useAllUsers, useUser } from "../../config/redux/hooks";
import { toggleFollowUser } from "../../config/redux/actions/userAction";
import { getUserId } from "../../config/storage";

const Suggested = () => {
  const currentUserId = getUserId();
  const { data: user, isLoading: userLoading } = useUser();
  const { data: allUsers, isLoading: usersLoading } = useAllUsers();
  const [followOverrides, setFollowOverrides] = useState({});

  const suggestedUsers = allUsers
    .filter((item) => item?.user_id !== currentUserId)
    .slice(-5)
    .reverse();

  const handleToggleFollow = async (item) => {
    const prev =
      followOverrides[item.user_id] !== undefined
        ? followOverrides[item.user_id]
        : Boolean(item.is_following);

    setFollowOverrides((map) => ({ ...map, [item.user_id]: !prev }));
    const res = await toggleFollowUser(item.user_id);
    if (res) {
      setFollowOverrides((map) => ({
        ...map,
        [item.user_id]: Boolean(res.following),
      }));
    } else {
      setFollowOverrides((map) => ({ ...map, [item.user_id]: prev }));
    }
  };

  return (
    <div className="my-4">
      <div className="flex py-2 mb-2 justify-between items-center">
        {userLoading ? (
          <div
            role="status"
            className="max-w-sm animate-pulse flex items-center gap-2"
          >
            <div className="h-12 w-12 bg-gray-200 rounded-full dark:bg-gray-700" />
            <div>
              <div className="h-3 bg-gray-200 rounded-full dark:bg-gray-700 w-24 mb-2" />
              <div className="h-2.5 bg-gray-200 rounded-full dark:bg-gray-700 w-28" />
            </div>
          </div>
        ) : (
          <Link
            to={user.user_nickname ? `/${user.user_nickname}` : "/setting"}
            className="flex items-center"
          >
            <Avatar
              src={user.user_photo}
              size="lg"
              alt={user.user_nickname || "profilePic"}
            />
            <div className="px-2">
              <p className="font-semibold">{user.user_nickname}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {user.user_fullname}
              </p>
            </div>
          </Link>
        )}
        <Button
          variant="icon"
          component={Link}
          to="/setting"
          aria-label="Account settings"
        >
          <BsThreeDotsVertical />
        </Button>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-gray-500 font-medium dark:text-gray-400">
          Suggested for you
        </p>
        <Button variant="ghost" size="sm" component={Link} to="/search">
          See all
        </Button>
      </div>

      {usersLoading ? (
        <SuggestedSection />
      ) : (
        suggestedUsers.map((item, index) => {
          const isFollowing =
            followOverrides[item.user_id] !== undefined
              ? followOverrides[item.user_id]
              : Boolean(item.is_following);
          return (
            <div
              key={item.user_id ?? item.user_nickname ?? index}
              className="flex py-2 justify-between items-center"
            >
              <Link
                to={`/${item.user_nickname}`}
                className="flex items-center min-w-0"
              >
                <Avatar
                  src={item.user_photo}
                  size="lg"
                  alt={item.user_nickname || "profilePic"}
                />
                <div className="px-2 min-w-0">
                  <p className="font-semibold truncate">{item.user_nickname}</p>
                  <p className="text-gray-600 dark:text-gray-400 truncate text-sm">
                    {item.user_fullname}
                  </p>
                </div>
              </Link>
              <Button
                variant={isFollowing ? "secondary" : "ghost"}
                size="sm"
                onClick={() => handleToggleFollow(item)}
              >
                {isFollowing ? "Following" : "Follow"}
              </Button>
            </div>
          );
        })
      )}
    </div>
  );
};

export default Suggested;

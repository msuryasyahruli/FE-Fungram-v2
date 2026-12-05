import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  FaArrowLeft,
  FaBell,
  FaCheckDouble,
  FaCircleCheck,
} from "react-icons/fa6";
import Avatar from "../../components/Avatar/Avatar";
import Button from "../../components/Button/Button";
import ErrorState from "../../components/ErrorState/ErrorState";
import Spinner from "../../components/Spinner/Spinner";
import { useNotifications } from "../../config/redux/hooks";
import { markNotificationsRead } from "../../config/redux/actions/notificationAction";
import { formatRelativeTime } from "../../utils/formatTime";

const NOTIFICATION_TEXT = {
  like: "liked your post.",
  comment: "commented on your post.",
  follow: "started following you.",
  dm: "sent you a message.",
};

function getNotificationLink(item, location) {
  if ((item.kind === "like" || item.kind === "comment") && item.target_id) {
    return {
      to: `/p/${item.target_id}`,
      state: { background: location },
    };
  }
  if (item.kind === "dm") {
    return {
      to: item.target_id ? `/chat?c=${item.target_id}` : "/chat",
    };
  }
  return {
    to: `/${item.actor_username}`,
  };
}

const Index = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [refetchKey, setRefetchKey] = useState(0);
  const [isMarkingAll, setIsMarkingAll] = useState(false);
  const { notifications, unreadCount, isLoading, isError } =
    useNotifications(refetchKey);

  const handleMarkAllRead = async () => {
    if (unreadCount === 0 || isMarkingAll) return;
    setIsMarkingAll(true);
    try {
      await dispatch(markNotificationsRead());
    } finally {
      setIsMarkingAll(false);
    }
  };

  const handleMarkSingleRead = (item) => {
    if (!item.read_at) {
      dispatch(markNotificationsRead([item.id]));
    }
  };

  return (
    <div className="flex min-h-svh w-full justify-center px-4 py-8 md:px-0 md:py-0">
      <div className="w-full max-w-xl">
        <header className="sticky top-0 z-40 flex h-12 items-center justify-between border-b border-gray-200 bg-white px-2 dark:border-gray-800 dark:bg-[#14171d] minmd:hidden">
          <Button
            variant="icon"
            aria-label="Back"
            onClick={() => navigate(-1)}
          >
            <FaArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-base font-semibold text-gray-900 dark:text-gray-100">
            Notifications
          </h1>
          <div className="flex w-10 justify-end">
            {unreadCount > 0 && (
              <Button
                variant="icon"
                size="sm"
                aria-label="Mark all notifications as read"
                loading={isMarkingAll}
                onClick={handleMarkAllRead}
              >
                <FaCheckDouble className="text-[#0095F6]" />
              </Button>
            )}
          </div>
        </header>

        <header className="mb-4 hidden items-center justify-between border-b border-gray-200 pb-3 dark:border-gray-800 minmd:flex">
          <div>
            <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              Notifications
            </h1>
            {unreadCount > 0 && (
              <p className="text-xs text-gray-600 dark:text-gray-400">
                {unreadCount} unread
              </p>
            )}
          </div>
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<FaCheckDouble />}
              loading={isMarkingAll}
              onClick={handleMarkAllRead}
            >
              Mark all read
            </Button>
          )}
        </header>

        <div className="md:p-4">
          {isError && notifications.length === 0 ? (
            <ErrorState
              title="Failed to load notifications."
              error={isError}
              onRetry={() => setRefetchKey((n) => n + 1)}
            />
          ) : isLoading && notifications.length === 0 ? (
            <div className="py-12">
              <Spinner />
            </div>
          ) : notifications.length === 0 ? (
            <div className="rounded-lg border border-gray-200 bg-white p-10 text-center dark:border-gray-800 dark:bg-[#181b21]">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-xl text-gray-700 dark:bg-gray-800 dark:text-gray-200">
                <FaBell aria-hidden="true" />
              </div>
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                No notifications yet
              </p>
              <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
                Likes, comments, follows, and new messages will appear here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200 overflow-hidden rounded-lg border border-gray-200 bg-white dark:divide-gray-800 dark:border-gray-800 dark:bg-[#181b21]">
              {notifications.map((item) => {
                const linkProps = getNotificationLink(item, location);
                const isUnread = !item.read_at;
                return (
                  <Link
                    key={item.id}
                    {...linkProps}
                    onClick={() => handleMarkSingleRead(item)}
                    className={`flex items-center justify-between gap-3 p-3.5 transition-colors hover:bg-gray-50 dark:hover:bg-[#232730] ${
                      isUnread ? "bg-blue-50/40 dark:bg-blue-950/20" : ""
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <Avatar
                        src={item.actor_avatar_url}
                        size={40}
                        alt={item.actor_username || "User"}
                      />
                      <div className="min-w-0 text-sm">
                        <p className="text-gray-800 dark:text-gray-100">
                          <span className="inline-flex items-center gap-1 font-semibold">
                            <span>{item.actor_username}</span>
                            {item.actor_verified && (
                              <FaCircleCheck
                                className="text-xs text-blue-500"
                                aria-label="Verified"
                              />
                            )}
                          </span>{" "}
                          {NOTIFICATION_TEXT[item.kind] || "interacted with you."}
                        </p>
                        <p className="mt-0.5 text-xs text-gray-600 dark:text-gray-400">
                          {formatRelativeTime(item.created_at)}
                        </p>
                      </div>
                    </div>
                    {isUnread && (
                      <span
                        aria-label="Unread"
                        className="h-2.5 w-2.5 flex-shrink-0 rounded-full bg-[#0095F6]"
                      />
                    )}
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Index;

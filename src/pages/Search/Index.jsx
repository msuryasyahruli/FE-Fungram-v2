import React from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { FaArrowLeft, FaMagnifyingGlass } from "react-icons/fa6";
import Button from "../../components/Button/Button";
import Spinner from "../../components/Spinner/Spinner";
import SuggestedSection from "../../components/Skeleton/SuggestedSection";
import UserRow from "../../components/UserRow/UserRow";
import { useAllUsers } from "../../config/redux/hooks";
import { getUserId } from "../../config/storage";
import { useFollowToggle } from "../../hooks/useFollowToggle";
import { useUserSearch } from "../../hooks/useUserSearch";

const Index = ({ showAllUsers = true }) => {
  const navigate = useNavigate();
  const currentUserId = getUserId();
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";

  const {
    query: input,
    setQuery: setInput,
    results,
    isLoading: searchLoading,
    hasQuery,
  } = useUserSearch({ initialQuery });

  const { data: allUsers, isLoading: allUsersLoading } = useAllUsers(
    undefined,
    { enabled: showAllUsers },
  );
  const { getState, toggle } = useFollowToggle();

  const discoverUsers = allUsers.filter(
    (item) => item?.user_id && item.user_id !== currentUserId,
  );
  const items = hasQuery ? results : discoverUsers;
  const isLoading = hasQuery ? searchLoading : allUsersLoading;
  const shouldShowList = showAllUsers || hasQuery;

  return (
    <div className="flex w-full justify-center">
      <div className="flex w-full max-w-md flex-col px-4 py-8 md:py-3">
        <div className="flex items-center gap-2">
          {showAllUsers && (
            <div className="minmd:hidden">
              <Button
                variant="icon"
                size="sm"
                aria-label="Back"
                onClick={() => navigate(-1)}
              >
                <FaArrowLeft />
              </Button>
            </div>
          )}
          <div className="flex min-h-[44px] w-full flex-1 items-center justify-between gap-2 rounded-full bg-gray-100 px-3.5 py-2 focus-within:ring-2 focus-within:ring-blue-500/50 dark:bg-[#232730]">
            <input
              className="w-full bg-transparent text-sm text-gray-900 outline-none dark:text-gray-100 dark:placeholder:text-gray-400 md:text-base"
              type="text"
              placeholder="Search users..."
              aria-label="Search users"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <FaMagnifyingGlass
              className="text-gray-600 dark:text-gray-400"
              aria-hidden="true"
            />
          </div>
        </div>

        {shouldShowList && (
          <div className="mt-4">
            <div className="mb-2 flex items-center justify-between gap-2">
              <h1 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                {hasQuery ? "Search results" : "All people"}
              </h1>
              {isLoading && items.length > 0 && (
                <Spinner size={16} className="py-0" />
              )}
            </div>

            <div className="divide-y divide-gray-200 overflow-hidden rounded-lg border border-gray-200 bg-white dark:divide-gray-800 dark:border-gray-800 dark:bg-[#181b21]">
              {isLoading && items.length === 0 ? (
                <div className="p-3">
                  {hasQuery ? <Spinner size={20} /> : <SuggestedSection />}
                </div>
              ) : items.length === 0 ? (
                <p className="py-6 text-center text-sm text-gray-600 dark:text-gray-400">
                  No users found.
                </p>
              ) : (
                items.map((item, id) => {
                  const isSelf = item.user_id === currentUserId;
                  const { following } = getState(
                    item.user_id,
                    item.is_following,
                  );
                  return (
                    <UserRow
                      key={item.user_id ?? item.user_nickname ?? id}
                      user={item}
                      avatarSize={40}
                      className="px-3.5 py-2.5 transition-colors hover:bg-gray-50 dark:hover:bg-[#232730]"
                      showFollowButton={!hasQuery && !isSelf}
                      isFollowing={following}
                      onToggleFollow={(u) => toggle(u.user_id, u.is_following)}
                    />
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;

import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FaCircleCheck, FaMagnifyingGlass } from "react-icons/fa6";
import Avatar from "../../components/Avatar/Avatar";
import Button from "../../components/Button/Button";
import Spinner from "../../components/Spinner/Spinner";
import { useUserSearch } from "../../hooks/useUserSearch";

const Index = () => {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const {
    query: input,
    setQuery: setInput,
    results,
    isLoading,
    hasQuery,
  } = useUserSearch({ initialQuery });

  return (
    <div className="flex justify-center w-full">
      <div className="flex flex-col w-full max-w-md px-4 py-8 md:py-3">
        <div className="bg-gray-100 dark:bg-[#232730] min-h-[44px] py-2 px-3.5 w-full rounded-full h-fit justify-between flex items-center gap-2 focus-within:ring-2 focus-within:ring-blue-500/50">
          <input
            className="bg-transparent outline-none w-full text-sm md:text-base text-gray-900 dark:text-gray-100 dark:placeholder:text-gray-400"
            type="text"
            placeholder="Search"
            aria-label="Search users"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <FaMagnifyingGlass
            className="text-gray-600 dark:text-gray-400"
            aria-hidden="true"
          />
        </div>
        {hasQuery && (
          <div className="flex flex-col border border-gray-200 bg-white dark:border-gray-800 dark:bg-[#181b21] rounded-lg my-3 p-2 gap-1 max-h-72 overflow-auto w-full">
            {isLoading ? (
              <div className="py-3">
                <Spinner size={20} />
              </div>
            ) : results.length === 0 ? (
              <p className="py-3 text-center text-sm text-gray-600 dark:text-gray-400">
                No users found.
              </p>
            ) : (
              results.map((item, id) => (
                <Button
                  key={item.user_id ?? item.user_nickname ?? id}
                  component={Link}
                  to={`/${item.user_nickname}`}
                  variant="secondary"
                  size="sm"
                  fullWidth
                  leftIcon={
                    <Avatar
                      src={item.user_photo}
                      size={28}
                      alt={item.user_nickname}
                    />
                  }
                  sx={{ justifyContent: "flex-start", fontWeight: 500 }}
                >
                  <span className="flex min-w-0 items-center gap-1.5">
                    <span className="truncate">{item.user_nickname}</span>
                    {item.is_verified_badge && (
                      <FaCircleCheck
                        className="flex-shrink-0 text-xs text-blue-500"
                        aria-label="Verified"
                      />
                    )}
                    {item.user_fullname && (
                      <span className="truncate text-xs font-normal text-gray-500 dark:text-gray-400">
                        {item.user_fullname}
                      </span>
                    )}
                  </span>
                </Button>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;

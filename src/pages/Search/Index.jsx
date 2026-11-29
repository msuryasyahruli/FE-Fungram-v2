import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { useAllUsers } from "../../config/redux/hooks";
import Avatar from "../../components/Avatar/Avatar";
import Button from "../../components/Button/Button";

const Index = () => {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [input, setInput] = useState(initialQuery);
  const { data } = useAllUsers();

  useEffect(() => {
    if (initialQuery) {
      setInput(initialQuery);
    }
  }, [initialQuery]);
  const query = input.trim().toLowerCase();

  const filtered = query
    ? data.filter(
        (user) =>
          user?.user_nickname &&
          user.user_nickname.toLowerCase().includes(query),
      )
    : [];

  return (
    <div className="flex justify-center w-full">
      <div className="flex flex-col w-full max-w-md px-4 py-8 md:py-3">
        <div className="bg-gray-200 dark:bg-gray-800 py-1.5 px-3 w-full rounded-full h-fit justify-between flex items-center gap-2 focus-within:ring-2 focus-within:ring-blue-500/50">
          <input
            className="bg-transparent outline-none w-full text-sm text-gray-900 dark:text-gray-100 dark:placeholder:text-gray-400"
            type="text"
            placeholder="Search"
            aria-label="Search users"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <FaMagnifyingGlass className="text-gray-600 dark:text-gray-400" aria-hidden="true" />
        </div>
        {query && (
          <div className="flex flex-col bg-gray-100 dark:bg-[#181b21] rounded-lg my-3 p-2 gap-1 max-h-60 overflow-auto w-full">
            {filtered.length === 0 ? (
              <p className="py-3 text-center text-sm text-gray-600 dark:text-gray-400">
                No users found.
              </p>
            ) : (
              filtered.map((item, id) => (
                <Button
                  key={item.user_nickname ?? id}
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
                  {item.user_nickname}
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

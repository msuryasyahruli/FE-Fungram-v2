import React from "react";
import { FaCircleCheck, FaMagnifyingGlass, FaXmark } from "react-icons/fa6";
import Modal from "./Modal";
import Avatar from "../Avatar/Avatar";
import Button from "../Button/Button";
import Spinner from "../Spinner/Spinner";
import { useUserSearch } from "../../hooks/useUserSearch";
import { getUserId } from "../../config/storage";

const NewChatModal = ({ open, onClose, onSelectUser }) => {
  const currentUserId = getUserId();
  const { query, setQuery, results, isLoading, hasQuery } = useUserSearch({
    excludeUserId: currentUserId,
    enabled: open,
  });

  return (
    <Modal
      open={open}
      onClose={onClose}
      ariaLabel="New message"
      showCloseButton={false}
      contentClassName="w-full max-w-sm mx-4 rounded-lg border border-gray-200 dark:border-gray-800"
    >
      <header className="flex h-12 items-center justify-between border-b border-gray-200 px-4 dark:border-gray-800">
        <div className="w-8" />
        <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">
          New message
        </h2>
        <Button variant="icon" size="sm" aria-label="Close" onClick={onClose}>
          <FaXmark className="text-xl" />
        </Button>
      </header>

      <div className="p-3">
        <div className="flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1.5 dark:bg-gray-800 focus-within:ring-2 focus-within:ring-blue-500/50">
          <FaMagnifyingGlass
            className="text-xs text-gray-500 dark:text-gray-400"
            aria-hidden="true"
          />
          <input
            type="text"
            placeholder="Search username..."
            aria-label="Search user to message"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm text-gray-900 outline-none dark:text-gray-100 dark:placeholder:text-gray-400"
          />
        </div>

        <div className="mt-3 max-h-64 overflow-y-auto overscroll-contain">
          {!hasQuery ? (
            <p className="py-6 text-center text-xs text-gray-600 dark:text-gray-400">
              Type a username or name to start chatting.
            </p>
          ) : isLoading ? (
            <Spinner size={20} />
          ) : results.length === 0 ? (
            <p className="py-6 text-center text-sm text-gray-600 dark:text-gray-400">
              No users found.
            </p>
          ) : (
            <div className="space-y-1">
              {results.map((u) => (
                <Button
                  key={u.user_id}
                  variant="secondary"
                  size="sm"
                  fullWidth
                  onClick={() => onSelectUser?.(u)}
                  leftIcon={
                    <Avatar
                      src={u.user_photo}
                      size={32}
                      alt={u.user_nickname}
                    />
                  }
                  sx={{ justifyContent: "flex-start" }}
                >
                  <span className="flex min-w-0 items-center gap-1.5">
                    <span className="truncate font-semibold">
                      {u.user_nickname}
                    </span>
                    {u.is_verified_badge && (
                      <FaCircleCheck
                        className="flex-shrink-0 text-xs text-blue-500"
                        aria-label="Verified"
                      />
                    )}
                    {u.user_fullname && (
                      <span className="truncate text-xs font-normal text-gray-500 dark:text-gray-400">
                        {u.user_fullname}
                      </span>
                    )}
                  </span>
                </Button>
              ))}
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default NewChatModal;

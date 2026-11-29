import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaCircleCheck, FaXmark } from "react-icons/fa6";
import Modal from "./Modal";
import Avatar from "../Avatar/Avatar";
import Button from "../Button/Button";
import Spinner from "../Spinner/Spinner";

const FollowListModal = ({ open, title, fetcher, onClose }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open || !fetcher) return undefined;
    let active = true;
    setLoading(true);
    fetcher()
      .then((list) => {
        if (active) setUsers(list);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [open, fetcher]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      ariaLabel={title || "Users"}
      showCloseButton={false}
      contentClassName="w-full max-w-sm mx-4 rounded-lg border border-gray-200 dark:border-gray-800"
    >
      <header className="flex h-12 items-center justify-between border-b border-gray-200 px-4 dark:border-gray-800">
        <div className="w-8" />
        <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">
          {title}
        </h2>
        <Button
          variant="icon"
          size="sm"
          aria-label="Close"
          onClick={onClose}
        >
          <FaXmark className="text-xl" />
        </Button>
      </header>

      <div className="max-h-80 overflow-y-auto overscroll-contain p-3">
        {loading ? (
          <Spinner size={24} />
        ) : users.length === 0 ? (
          <p className="py-8 text-center text-sm text-gray-600 dark:text-gray-400">
            No users yet.
          </p>
        ) : (
          <div className="space-y-2">
            {users.map((u) => (
              <Link
                key={u.user_id || u.user_nickname}
                to={`/${u.user_nickname}`}
                onClick={onClose}
                className="flex items-center gap-3 rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <Avatar
                  src={u.user_photo}
                  size={40}
                  alt={u.user_nickname}
                />
                <div className="min-w-0">
                  <p className="flex items-center gap-1 truncate text-sm font-semibold text-gray-900 dark:text-gray-100">
                    <span className="truncate">{u.user_nickname}</span>
                    {u.is_verified_badge && (
                      <FaCircleCheck
                        className="flex-shrink-0 text-xs text-blue-500"
                        aria-label="Verified"
                      />
                    )}
                  </p>
                  {u.user_fullname && (
                    <p className="truncate text-xs text-gray-600 dark:text-gray-400">
                      {u.user_fullname}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </Modal>
  );
};

export default FollowListModal;

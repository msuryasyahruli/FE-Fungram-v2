import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaRegBell } from "react-icons/fa6";
import logoCompactImg from "../../assets/image/FunW.png";
import Button from "../../components/Button/Button";

const Header = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const notifications = useSelector(
    (s) => s.notification.notifications.data || [],
  );
  const unreadCount = notifications.filter((n) => !n.read_at).length;

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search");
  };

  return (
    <header className="sticky top-0 z-40 flex h-12 w-full items-center justify-between gap-2 border-b border-gray-200 bg-white px-3 dark:border-gray-800 dark:bg-[#14171d] minmd:hidden">
      <Link
        to="/"
        aria-label="Fungram home"
        className="flex h-10 w-10 flex-shrink-0 items-center justify-center"
      >
        <img
          src={logoCompactImg}
          alt="Fungram logo"
          className="h-8 w-8 object-contain dark:brightness-0 dark:invert"
        />
      </Link>

      <form onSubmit={handleSubmit} className="w-full max-w-[240px]">
        <input
          type="search"
          placeholder="Search"
          aria-label="Search users"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-full bg-gray-100 px-3 py-1.5 text-sm text-gray-900 outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 dark:bg-[#232730] dark:text-gray-100 dark:placeholder:text-gray-400"
        />
      </form>

      <Button
        variant="icon"
        component={Link}
        to="/notifications"
        aria-label={
          unreadCount > 0
            ? `Notifications (${unreadCount} unread)`
            : "Notifications"
        }
        className="relative flex-shrink-0"
      >
        <span className="relative inline-flex text-xl">
          <FaRegBell />
          {unreadCount > 0 && (
            <span
              aria-hidden="true"
              className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#ED4956] ring-2 ring-white dark:ring-[#14171d]"
            />
          )}
        </span>
      </Button>
    </header>
  );
};

export default Header;

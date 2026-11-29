import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logoCompactImg from "../../assets/image/FunW.png";

const Header = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search");
  };

  return (
    <header className="sticky top-0 z-40 flex h-12 w-full items-center justify-center border-b border-gray-200 bg-white px-3 dark:border-gray-800 dark:bg-[#14171d] minmd:hidden">
      <img
        src={logoCompactImg}
        alt="Fungram logo"
        className="absolute left-2 h-9 w-9 object-contain dark:brightness-0 dark:invert"
      />
      <form onSubmit={handleSubmit} className="w-full max-w-[220px]">
        <input
          type="search"
          placeholder="Search"
          aria-label="Search users"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-full bg-gray-200 px-3 py-1 text-sm text-gray-900 outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-400"
        />
      </form>
    </header>
  );
};

export default Header;

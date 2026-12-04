import { useEffect, useState } from "react";
import { searchUsers } from "../config/redux/actions/userAction";

export function useUserSearch({
  initialQuery = "",
  excludeUserId = null,
  enabled = true,
  delayMs = 200,
  searchFn = searchUsers,
} = {}) {
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const trimmedQuery = query.trim();

  useEffect(() => {
    if (!enabled || !trimmedQuery) {
      setResults([]);
      setIsLoading(false);
      return undefined;
    }

    let active = true;
    setIsLoading(true);
    const timer = setTimeout(() => {
      Promise.resolve(searchFn(trimmedQuery))
        .then((list) => {
          if (!active) return;
          const items = Array.isArray(list) ? list : [];
          setResults(
            excludeUserId
              ? items.filter((u) => u.user_id !== excludeUserId)
              : items,
          );
        })
        .catch(() => {
          if (active) setResults([]);
        })
        .finally(() => {
          if (active) setIsLoading(false);
        });
    }, delayMs);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [enabled, trimmedQuery, excludeUserId, delayMs, searchFn]);

  return {
    query,
    setQuery,
    results,
    isLoading,
    hasQuery: Boolean(trimmedQuery),
  };
}

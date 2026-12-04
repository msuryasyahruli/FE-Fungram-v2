import { useCallback, useRef, useState } from "react";
import { toggleFollowUser } from "../config/redux/actions/userAction";

export function useFollowToggle({ onToggle = toggleFollowUser } = {}) {
  const [overrides, setOverrides] = useState({});
  const pendingRef = useRef(new Set());

  const getState = useCallback(
    (userId, fallbackFollowing = false, fallbackCount = 0) => {
      const override = userId ? overrides[userId] : undefined;
      return {
        following:
          override?.following !== undefined
            ? override.following
            : Boolean(fallbackFollowing),
        count:
          override?.count !== undefined
            ? override.count
            : Number(fallbackCount) || 0,
      };
    },
    [overrides],
  );

  const toggle = useCallback(
    async (userId, fallbackFollowing = false, fallbackCount = 0) => {
      if (!userId || pendingRef.current.has(userId)) return null;

      const current = getState(userId, fallbackFollowing, fallbackCount);
      const nextFollowing = !current.following;
      const nextCount = Math.max(0, current.count + (nextFollowing ? 1 : -1));

      pendingRef.current.add(userId);
      setOverrides((prev) => ({
        ...prev,
        [userId]: { following: nextFollowing, count: nextCount },
      }));

      try {
        const res = await onToggle(userId);
        if (res) {
          const reconciled = {
            following: Boolean(res.following),
            count:
              res.followers_count !== undefined
                ? Number(res.followers_count) || 0
                : nextCount,
          };
          setOverrides((prev) => ({ ...prev, [userId]: reconciled }));
          return reconciled;
        }
        setOverrides((prev) => ({ ...prev, [userId]: current }));
        return null;
      } catch {
        setOverrides((prev) => ({ ...prev, [userId]: current }));
        return null;
      } finally {
        pendingRef.current.delete(userId);
      }
    },
    [getState, onToggle],
  );

  return { getState, toggle };
}

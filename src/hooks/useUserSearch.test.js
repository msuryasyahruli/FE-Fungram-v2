import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useUserSearch } from "./useUserSearch";

describe("useUserSearch", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("debounces queries and filters out excludeUserId", async () => {
    const searchFn = vi.fn().mockResolvedValue([
      { user_id: "me", user_nickname: "jane" },
      { user_id: "u2", user_nickname: "jhon" },
    ]);

    const { result } = renderHook(() =>
      useUserSearch({ excludeUserId: "me", delayMs: 200, searchFn }),
    );

    act(() => {
      result.current.setQuery("  jh ");
    });

    expect(searchFn).not.toHaveBeenCalled();

    await act(async () => {
      vi.advanceTimersByTime(200);
      await Promise.resolve();
    });

    expect(searchFn).toHaveBeenCalledWith("jh");
    expect(result.current.results).toEqual([
      { user_id: "u2", user_nickname: "jhon" },
    ]);
  });

  it("clears results immediately when query is emptied", async () => {
    const searchFn = vi.fn().mockResolvedValue([
      { user_id: "u2", user_nickname: "jhon" },
    ]);

    const { result } = renderHook(() =>
      useUserSearch({ initialQuery: "jh", delayMs: 100, searchFn }),
    );

    await act(async () => {
      vi.advanceTimersByTime(100);
      await Promise.resolve();
    });
    expect(result.current.results).toHaveLength(1);

    act(() => {
      result.current.setQuery("   ");
    });

    expect(result.current.hasQuery).toBe(false);
    expect(result.current.results).toEqual([]);
  });
});

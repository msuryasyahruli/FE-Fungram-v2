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
      { id: "me", username: "jane" },
      { id: "u2", username: "jhon" },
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
      { id: "u2", username: "jhon" },
    ]);
  });

  it("clears results immediately when query is emptied", async () => {
    const searchFn = vi.fn().mockResolvedValue([
      { id: "u2", username: "jhon" },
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

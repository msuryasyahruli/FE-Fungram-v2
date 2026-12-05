import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { usePaginatedPosts } from "./postHook";

describe("usePaginatedPosts", () => {
  it("loads page 1, appends page 2 without duplicates, and stops at totalPage", async () => {
    const fetchPage = vi
      .fn()
      .mockResolvedValueOnce({
        posts: [{ post_id: "p1" }, { post_id: "p2" }],
        pagination: { currentPage: 1, totalPage: 2, totalData: 3 },
      })
      .mockResolvedValueOnce({
        posts: [{ post_id: "p2" }, { post_id: "p3" }],
        pagination: { currentPage: 2, totalPage: 2, totalData: 3 },
      });

    const { result } = renderHook(() =>
      usePaginatedPosts(2, 2, { fetchPage }),
    );

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(fetchPage).toHaveBeenCalledWith({ page: 1, limit: 2 });
    expect(result.current.posts).toEqual([
      { post_id: "p1" },
      { post_id: "p2" },
    ]);
    expect(result.current.hasMore).toBe(true);

    await act(async () => {
      await result.current.loadMore();
    });

    expect(fetchPage).toHaveBeenCalledWith({ page: 2, limit: 2 });
    expect(result.current.posts).toEqual([
      { post_id: "p1" },
      { post_id: "p2" },
      { post_id: "p3" },
    ]);
    expect(result.current.hasMore).toBe(false);

    await act(async () => {
      await result.current.loadMore();
    });
    expect(fetchPage).toHaveBeenCalledTimes(2);
  });

  it("sets error state on failure and resets cleanly on retry", async () => {
    const fetchPage = vi
      .fn()
      .mockRejectedValueOnce(new Error("Network error"))
      .mockResolvedValueOnce({
        posts: [{ post_id: "p1" }],
        pagination: { currentPage: 1, totalPage: 1, totalData: 1 },
      });

    const { result } = renderHook(() =>
      usePaginatedPosts(12, 12, { fetchPage }),
    );

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.isError).toBeTruthy();
    expect(result.current.posts).toEqual([]);

    await act(async () => {
      await result.current.retry();
    });

    expect(result.current.isError).toBe(false);
    expect(result.current.posts).toEqual([{ post_id: "p1" }]);
    expect(result.current.hasMore).toBe(false);
  });
});

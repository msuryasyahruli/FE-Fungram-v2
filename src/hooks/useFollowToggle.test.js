import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useFollowToggle } from "./useFollowToggle";

describe("useFollowToggle", () => {
  it("applies optimistic follow state and reconciles with server response", async () => {
    const onToggle = vi.fn().mockResolvedValue({
      following: true,
      followers_count: 12,
    });

    const { result } = renderHook(() => useFollowToggle({ onToggle }));

    expect(result.current.getState("u1", false, 5)).toEqual({
      following: false,
      count: 5,
    });

    await act(async () => {
      await result.current.toggle("u1", false, 5);
    });

    expect(onToggle).toHaveBeenCalledWith("u1");
    expect(result.current.getState("u1", false, 5)).toEqual({
      following: true,
      count: 12,
    });
  });

  it("rolls back optimistic state when request fails or returns null", async () => {
    const onToggle = vi.fn().mockResolvedValue(null);

    const { result } = renderHook(() => useFollowToggle({ onToggle }));

    await act(async () => {
      await result.current.toggle("u1", true, 8);
    });

    expect(result.current.getState("u1", true, 8)).toEqual({
      following: true,
      count: 8,
    });
  });
});

import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { getPeerParticipant, hasUnreadMessage, useChat } from "./useChat";

describe("chat helpers", () => {
  it("resolves peer participant and unread status", () => {
    const conv = {
      id: "c1",
      participants: [
        { user_id: "me", username: "jane", last_read_at: "2026-12-01T10:00:00Z" },
        { user_id: "peer", username: "alex", last_read_at: null },
      ],
      last_message: {
        id: "m1",
        sender_id: "peer",
        body: "Hello",
        created_at: "2026-12-01T10:05:00Z",
      },
    };

    expect(getPeerParticipant(conv, "me").username).toBe("alex");
    expect(hasUnreadMessage(conv, "me")).toBe(true);
    expect(hasUnreadMessage(conv, "peer")).toBe(false);
  });
});

describe("useChat", () => {
  it("loads messages in chronological order, marks read, and updates preview on send", async () => {
    const api = {
      fetchConversations: vi.fn().mockResolvedValue([
        {
          id: "c1",
          updated_at: "2026-12-01T10:00:00Z",
          participants: [
            { user_id: "me", username: "jane", last_read_at: null },
            { user_id: "peer", username: "alex", last_read_at: null },
          ],
          last_message: {
            id: "m1",
            sender_id: "peer",
            body: "Hi",
            created_at: "2026-12-01T10:00:00Z",
          },
        },
      ]),
      fetchMessages: vi.fn().mockResolvedValue([
        { id: "m2", sender_id: "me", body: "Second", created_at: "2026-12-01T10:01:00Z" },
        { id: "m1", sender_id: "peer", body: "First", created_at: "2026-12-01T10:00:00Z" },
      ]),
      markConversationRead: vi.fn().mockResolvedValue(true),
      createConversation: vi.fn(),
      sendMessage: vi.fn().mockResolvedValue({
        id: "m3",
        conversation_id: "c1",
        sender_id: "me",
        body: "Third",
        created_at: "2026-12-01T10:02:00Z",
      }),
    };

    const { result } = renderHook(() =>
      useChat("c1", { currentUserId: "me", api }),
    );

    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(result.current.messages.map((m) => m.id)).toEqual(["m1", "m2"]);
    expect(api.markConversationRead).toHaveBeenCalledWith("c1");
    expect(hasUnreadMessage(result.current.conversations[0], "me")).toBe(false);

    await act(async () => {
      await result.current.sendMessage("  Third  ");
    });

    expect(api.sendMessage).toHaveBeenCalledWith("c1", { body: "Third" });
    expect(result.current.messages.map((m) => m.id)).toEqual(["m1", "m2", "m3"]);
    expect(result.current.conversations[0].last_message.body).toBe("Third");
  });
});

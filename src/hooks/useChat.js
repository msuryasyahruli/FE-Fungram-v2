import { useCallback, useEffect, useState } from "react";
import {
  createConversation,
  fetchConversations,
  fetchMessages,
  markConversationRead,
  sendMessage as sendMessageRequest,
} from "../config/redux/actions/conversationAction";
import { getUserId } from "../config/storage";

export function getPeerParticipant(conversation, currentUserId) {
  const list = conversation?.participants || [];
  return list.find((p) => p.user_id !== currentUserId) || list[0] || {};
}

export function hasUnreadMessage(conversation, currentUserId) {
  const last = conversation?.last_message;
  if (!last || last.sender_id === currentUserId) return false;
  const self = (conversation?.participants || []).find(
    (p) => p.user_id === currentUserId,
  );
  if (!self?.last_read_at) return true;
  return new Date(last.created_at) > new Date(self.last_read_at);
}

const DEFAULT_API = {
  fetchConversations,
  createConversation,
  fetchMessages,
  markConversationRead,
  sendMessage: sendMessageRequest,
};

export function useChat(
  activeId,
  { currentUserId = getUserId(), api = DEFAULT_API } = {},
) {
  const [conversations, setConversations] = useState([]);
  const [isLoadingConversations, setIsLoadingConversations] = useState(true);
  const [messages, setMessages] = useState([]);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);

  const loadConversations = useCallback(
    async (showLoader = false) => {
      if (showLoader) setIsLoadingConversations(true);
      const list = await api.fetchConversations();
      setConversations(Array.isArray(list) ? list : []);
      setIsLoadingConversations(false);
    },
    [api],
  );

  const loadMessages = useCallback(
    async (convId = activeId, showLoader = false) => {
      if (!convId) {
        setMessages([]);
        return;
      }
      if (showLoader) setIsLoadingMessages(true);
      const list = await api.fetchMessages(convId);
      setMessages(Array.isArray(list) ? [...list].reverse() : []);
      setIsLoadingMessages(false);

      await api.markConversationRead(convId);
      const readTimestamp = new Date().toISOString();
      setConversations((prev) =>
        prev.map((c) => {
          if (c.id !== convId) return c;
          return {
            ...c,
            participants: (c.participants || []).map((p) =>
              p.user_id === currentUserId
                ? { ...p, last_read_at: readTimestamp }
                : p,
            ),
          };
        }),
      );
    },
    [activeId, api, currentUserId],
  );

  useEffect(() => {
    loadConversations(true);
  }, [loadConversations]);

  useEffect(() => {
    if (activeId) {
      loadMessages(activeId, true);
    } else {
      setMessages([]);
    }
  }, [activeId, loadMessages]);

  const startConversation = useCallback(
    async (participantId) => {
      const conv = await api.createConversation(participantId);
      if (conv?.id) {
        await loadConversations(false);
      }
      return conv;
    },
    [api, loadConversations],
  );

  const sendMessage = useCallback(
    async (body) => {
      const cleanBody = body?.trim();
      if (!cleanBody || !activeId) return null;

      const created = await api.sendMessage(activeId, { body: cleanBody });
      if (created) {
        setMessages((prev) => [...prev, created]);
        setConversations((prev) =>
          prev
            .map((c) =>
              c.id === activeId
                ? {
                    ...c,
                    last_message: created,
                    updated_at: created.created_at,
                  }
                : c,
            )
            .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at)),
        );
      }
      return created;
    },
    [activeId, api],
  );

  const activeConversation =
    conversations.find((c) => c.id === activeId) || null;
  const peer = getPeerParticipant(activeConversation, currentUserId);

  return {
    currentUserId,
    conversations,
    messages,
    activeConversation,
    peer,
    isLoadingConversations,
    isLoadingMessages,
    startConversation,
    sendMessage,
    reloadMessages: () => loadMessages(activeId, false),
  };
}

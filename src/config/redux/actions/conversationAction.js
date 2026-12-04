import fetch, { BASE_URL } from "../../fetch";
import Toast from "../../toast";

export const fetchConversations = async (params = { page: 1, limit: 30 }) => {
  try {
    const { data } = await fetch.get(`${BASE_URL}/conversations`, { params });
    return Array.isArray(data.data) ? data.data : [];
  } catch (error) {
    Toast.fire({
      icon: "error",
      title: error.response?.data?.message || "Unable to load conversations",
    });
    return [];
  }
};

export const createConversation = async (participantId) => {
  try {
    const { data } = await fetch.post(`${BASE_URL}/conversations`, {
      participant_id: participantId,
    });
    return data.data || null;
  } catch (error) {
    Toast.fire({
      icon: "error",
      title: error.response?.data?.message || "Unable to start conversation",
    });
    return null;
  }
};

export const fetchMessages = async (
  conversationId,
  params = { page: 1, limit: 50 },
) => {
  try {
    const { data } = await fetch.get(
      `${BASE_URL}/conversations/${conversationId}/messages`,
      { params },
    );
    return Array.isArray(data.data) ? data.data : [];
  } catch (error) {
    Toast.fire({
      icon: "error",
      title: error.response?.data?.message || "Unable to load messages",
    });
    return [];
  }
};

export const sendMessage = async (conversationId, payload) => {
  try {
    const { data } = await fetch.post(
      `${BASE_URL}/conversations/${conversationId}/messages`,
      payload,
    );
    return data.data || null;
  } catch (error) {
    Toast.fire({
      icon: "error",
      title: error.response?.data?.message || "Unable to send message",
    });
    return null;
  }
};

export const markConversationRead = async (conversationId) => {
  try {
    await fetch.patch(`${BASE_URL}/conversations/${conversationId}/read`);
    return true;
  } catch {
    return false;
  }
};

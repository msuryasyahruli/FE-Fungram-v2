import React, { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  FaArrowLeft,
  FaPaperPlane,
  FaPenToSquare,
  FaRegCommentDots,
  FaRotateRight,
} from "react-icons/fa6";
import Avatar from "../../components/Avatar/Avatar";
import Button from "../../components/Button/Button";
import Form from "../../components/Form/Form";
import NewChatModal from "../../components/Modal/NewChatModal";
import Spinner from "../../components/Spinner/Spinner";
import {
  getPeerParticipant,
  hasUnreadMessage,
  useChat,
} from "../../hooks/useChat";
import { formatRelativeTime } from "../../utils/formatTime";
import { MESSAGE_BODY_RULES } from "../../utils/validationRules";

const Chat = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeId = searchParams.get("c") || "";
  const [newChatOpen, setNewChatOpen] = useState(false);
  const threadEndRef = useRef(null);

  const {
    currentUserId,
    conversations,
    messages,
    peer,
    isLoadingConversations,
    isLoadingMessages,
    startConversation,
    sendMessage,
    reloadMessages,
  } = useChat(activeId);

  const form = useForm({
    defaultValues: { body: "" },
  });
  const {
    register,
    watch,
    reset,
    formState: { isSubmitting },
  } = form;
  const bodyValue = watch("body");

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  const handleStartConversation = async (targetUser) => {
    setNewChatOpen(false);
    const conv = await startConversation(targetUser.id);
    if (conv?.id) {
      setSearchParams({ c: conv.id });
    }
  };

  const handleSend = async (values) => {
    const created = await sendMessage(values.body);
    if (created) {
      reset();
    }
  };

  return (
    <div className="flex h-svh w-full justify-center minmd:p-6 md:h-[calc(100svh-3.5rem-env(safe-area-inset-bottom))] md:p-0">
      <div className="flex min-h-0 w-full max-w-5xl overflow-hidden bg-white dark:bg-[#181b21] minmd:rounded-lg minmd:border minmd:border-gray-200 dark:minmd:border-gray-800">
        <aside
          className={`flex min-h-0 w-80 flex-shrink-0 flex-col border-e border-gray-200 dark:border-gray-800 md:w-full ${
            activeId ? "md:hidden" : "flex"
          }`}
        >
          <header className="flex h-14 items-center justify-between border-b border-gray-200 px-4 dark:border-gray-800">
            <h1 className="text-base font-semibold text-gray-900 dark:text-gray-100">
              Messages
            </h1>
            <Button
              variant="icon"
              size="sm"
              aria-label="New message"
              onClick={() => setNewChatOpen(true)}
            >
              <FaPenToSquare />
            </Button>
          </header>

          <div className="flex-1 overflow-y-auto overscroll-contain">
            {isLoadingConversations ? (
              <div className="py-10">
                <Spinner size={24} />
              </div>
            ) : conversations.length === 0 ? (
              <div className="px-4 py-12 text-center">
                <p className="text-sm font-medium text-gray-800 dark:text-gray-100">
                  No conversations yet
                </p>
                <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
                  Start a direct chat with someone on Fungram.
                </p>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setNewChatOpen(true)}
                  sx={{ mt: 2 }}
                >
                  New message
                </Button>
              </div>
            ) : (
              conversations.map((conv) => {
                const other = getPeerParticipant(conv, currentUserId);
                const isSelected = conv.id === activeId;
                const unread = hasUnreadMessage(conv, currentUserId);
                const preview =
                  conv.last_message?.body ||
                  (conv.last_message?.media_url
                    ? "Sent an image"
                    : "No messages yet");
                return (
                  <Link
                    key={conv.id}
                    to={`/chat?c=${conv.id}`}
                    className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-gray-50 dark:hover:bg-[#232730] ${
                      isSelected ? "bg-gray-100 dark:bg-[#232730]" : ""
                    }`}
                  >
                    <Avatar
                      src={other.avatar_url}
                      size={44}
                      alt={other.username || "User"}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-sm font-semibold text-gray-900 dark:text-gray-100">
                          {other.username || "Unknown user"}
                        </span>
                        {conv.last_message?.created_at && (
                          <span className="flex-shrink-0 text-xs text-gray-500 dark:text-gray-400">
                            {formatRelativeTime(conv.last_message.created_at)}
                          </span>
                        )}
                      </div>
                      <p
                        className={`truncate text-xs ${
                          unread
                            ? "font-semibold text-gray-900 dark:text-gray-100"
                            : "text-gray-600 dark:text-gray-400"
                        }`}
                      >
                        {preview}
                      </p>
                    </div>
                    {unread && (
                      <span
                        aria-label="Unread message"
                        className="h-2.5 w-2.5 flex-shrink-0 rounded-full bg-[#0095F6]"
                      />
                    )}
                  </Link>
                );
              })
            )}
          </div>
        </aside>

        <section
          className={`flex min-h-0 flex-1 flex-col ${activeId ? "flex" : "md:hidden"}`}
        >
          {!activeId ? (
            <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-2xl text-gray-700 dark:bg-gray-800 dark:text-gray-200">
                <FaRegCommentDots aria-hidden="true" />
              </div>
              <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">
                Your messages
              </h2>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                Select a conversation or start a new message.
              </p>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setNewChatOpen(true)}
                sx={{ mt: 2 }}
              >
                Send message
              </Button>
            </div>
          ) : (
            <>
              <header className="flex h-14 items-center justify-between border-b border-gray-200 px-3 dark:border-gray-800">
                <div className="flex min-w-0 items-center gap-2">
                  <div className="minmd:hidden">
                    <Button
                      variant="icon"
                      size="sm"
                      aria-label="Back to conversations"
                      onClick={() => setSearchParams({})}
                    >
                      <FaArrowLeft />
                    </Button>
                  </div>
                  <Link
                    to={peer.username ? `/${peer.username}` : "/chat"}
                    className="flex min-w-0 items-center gap-2.5"
                  >
                    <Avatar
                      src={peer.avatar_url}
                      size={36}
                      alt={peer.username || "User"}
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-gray-900 dark:text-gray-100">
                        {peer.username || "Conversation"}
                      </p>
                      {peer.display_name && (
                        <p className="truncate text-xs text-gray-600 dark:text-gray-400">
                          {peer.display_name}
                        </p>
                      )}
                    </div>
                  </Link>
                </div>

                <Button
                  variant="icon"
                  size="sm"
                  aria-label="Refresh messages"
                  onClick={reloadMessages}
                >
                  <FaRotateRight />
                </Button>
              </header>

              <div className="flex-1 space-y-2 overflow-y-auto overscroll-contain p-4">
                {isLoadingMessages && messages.length === 0 ? (
                  <div className="py-10">
                    <Spinner size={24} />
                  </div>
                ) : messages.length === 0 ? (
                  <p className="py-10 text-center text-xs text-gray-600 dark:text-gray-400">
                    No messages yet. Say hello!
                  </p>
                ) : (
                  messages.map((msg) => {
                    const isMine = msg.sender_id === currentUserId;
                    return (
                      <div
                        key={msg.id}
                        className={`flex ${isMine ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[75%] rounded-2xl px-3.5 py-2 text-sm ${
                            isMine
                              ? "bg-[#0095F6] text-white"
                              : "bg-gray-100 text-gray-900 dark:bg-[#232730] dark:text-gray-100"
                          }`}
                        >
                          {msg.media_url && (
                            <img
                              src={msg.media_url}
                              alt="Attachment"
                              className="mb-1.5 max-h-60 rounded-lg object-contain"
                            />
                          )}
                          {msg.body && (
                            <p className="whitespace-pre-line break-words">
                              {msg.body}
                            </p>
                          )}
                          <p
                            className={`mt-1 text-[10px] ${
                              isMine
                                ? "text-white/80"
                                : "text-gray-500 dark:text-gray-400"
                            }`}
                          >
                            {formatRelativeTime(msg.created_at)}
                          </p>
                        </div>
                      </div>
                    );
                  })
                )}
                <div ref={threadEndRef} />
              </div>

              <Form
                methods={form}
                onSubmit={handleSend}
                className="flex items-center gap-2 border-t border-gray-200 p-3 dark:border-gray-800"
              >
                <input
                  type="text"
                  placeholder="Message..."
                  aria-label="Message input"
                  maxLength={4000}
                  className="min-h-[44px] w-full rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm md:text-base text-gray-900 outline-none focus:border-[#0095F6] dark:border-gray-700 dark:bg-[#14171d] dark:text-gray-100 dark:placeholder:text-gray-400"
                  {...register("body", MESSAGE_BODY_RULES)}
                />
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  loading={isSubmitting}
                  disabled={!bodyValue?.trim()}
                  aria-label="Send message"
                  leftIcon={<FaPaperPlane />}
                >
                  Send
                </Button>
              </Form>
            </>
          )}
        </section>
      </div>

      <NewChatModal
        open={newChatOpen}
        onClose={() => setNewChatOpen(false)}
        onSelectUser={handleStartConversation}
      />
    </div>
  );
};

export default Chat;

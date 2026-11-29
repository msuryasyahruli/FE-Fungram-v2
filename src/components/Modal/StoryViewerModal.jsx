import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  BsChevronLeft,
  BsChevronRight,
  BsPatchCheckFill,
  BsPauseFill,
  BsPlayFill,
  BsTrash,
  BsX,
} from "react-icons/bs";
import Modal from "./Modal";
import Avatar from "../Avatar/Avatar";
import Button from "../Button/Button";
import { confirmModal } from "./AlertModal";
import { deleteStory } from "../../config/redux/actions/storyAction";
import { getUserId } from "../../config/storage";

const STORY_DURATION_MS = 5000;

const formatTimeAgo = (value) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const diffSec = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));
  if (diffSec < 60) return "just now";
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m`;
  const diffHr = Math.floor(diffMin / 60);
  return `${diffHr}h`;
};

const StoryViewerModal = ({
  open,
  groups = [],
  initialGroupIndex = 0,
  onClose,
  onDeleted,
}) => {
  const modalRef = useRef(null);
  const currentUserId = getUserId();

  const [groupIndex, setGroupIndex] = useState(initialGroupIndex);
  const [storyIndex, setStoryIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(() =>
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (open) {
      setGroupIndex(initialGroupIndex);
      setStoryIndex(0);
    }
  }, [open, initialGroupIndex]);

  const activeGroup = groups[groupIndex];
  const activeStory = activeGroup?.stories?.[storyIndex];

  const handleNext = useCallback(() => {
    if (!activeGroup) {
      onClose?.();
      return;
    }
    if (storyIndex < activeGroup.stories.length - 1) {
      setStoryIndex((i) => i + 1);
    } else if (groupIndex < groups.length - 1) {
      setGroupIndex((g) => g + 1);
      setStoryIndex(0);
    } else {
      onClose?.();
    }
  }, [activeGroup, groupIndex, groups.length, onClose, storyIndex]);

  const handlePrev = useCallback(() => {
    if (storyIndex > 0) {
      setStoryIndex((i) => i - 1);
    } else if (groupIndex > 0) {
      const prevGroup = groups[groupIndex - 1];
      setGroupIndex((g) => g - 1);
      setStoryIndex(Math.max(0, (prevGroup?.stories?.length || 1) - 1));
    }
  }, [groupIndex, groups, storyIndex]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "ArrowRight") handleNext();
      else if (e.key === "ArrowLeft") handlePrev();
      else if (e.key === " ") {
        e.preventDefault();
        setIsPaused((p) => !p);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, handleNext, handlePrev]);

  if (!open || !activeGroup || !activeStory) return null;

  const isOwner = activeStory.user_id === currentUserId;
  const hasPrev = groupIndex > 0 || storyIndex > 0;
  const hasNext =
    groupIndex < groups.length - 1 ||
    storyIndex < activeGroup.stories.length - 1;

  const handleDelete = async () => {
    setIsPaused(true);
    const confirmed = await confirmModal({
      target: modalRef.current || undefined,
      title: "Delete story?",
      text: "This story will be permanently removed.",
    });
    if (!confirmed) {
      setIsPaused(false);
      return;
    }

    const deleted = await deleteStory(activeStory.story_id);
    if (deleted) {
      onDeleted?.();
      onClose?.();
    } else {
      setIsPaused(false);
    }
  };

  return (
    <Modal
      ref={modalRef}
      open={open}
      onClose={onClose}
      ariaLabel={`${activeGroup.user_nickname} story`}
      showCloseButton={false}
      contentClassName="relative flex h-[88svh] w-full max-w-[420px] flex-col rounded-lg bg-black text-white md:h-full md:max-w-none md:rounded-none"
    >
      <div className="absolute top-0 left-0 right-0 z-20 bg-gradient-to-b from-black/75 via-black/35 to-transparent p-3">
        <div className="mb-2.5 flex gap-1">
          {activeGroup.stories.map((item, idx) => (
            <div
              key={item.story_id}
              className="h-1 flex-1 overflow-hidden rounded-full bg-white/30"
            >
              {idx < storyIndex ? (
                <div className="h-full w-full bg-white" />
              ) : idx === storyIndex ? (
                <div
                  key={`${activeGroup.user_id}-${item.story_id}`}
                  onAnimationEnd={handleNext}
                  className="h-full w-full origin-left bg-white"
                  style={{
                    animation: `story-progress ${STORY_DURATION_MS}ms linear forwards`,
                    animationPlayState: isPaused ? "paused" : "running",
                  }}
                />
              ) : (
                <div className="h-full w-0 bg-white" />
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2">
          <Link
            to={`/${activeGroup.user_nickname}`}
            onClick={onClose}
            className="flex min-w-0 items-center gap-2"
          >
            <Avatar
              src={activeGroup.user_photo}
              size={34}
              alt={activeGroup.user_nickname}
            />
            <div className="flex min-w-0 items-center gap-1.5 text-sm">
              <span className="truncate font-semibold text-white">
                {activeGroup.user_nickname}
              </span>
              {activeGroup.is_verified_badge && (
                <BsPatchCheckFill
                  className="flex-shrink-0 text-xs text-blue-400"
                  aria-label="Verified"
                />
              )}
              <span className="text-xs text-gray-300">
                {formatTimeAgo(activeStory.created_at)}
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-1 text-white">
            <Button
              variant="icon"
              size="sm"
              aria-label={isPaused ? "Play story" : "Pause story"}
              onClick={() => setIsPaused((p) => !p)}
              sx={{ color: "#ffffff" }}
            >
              {isPaused ? <BsPlayFill /> : <BsPauseFill />}
            </Button>
            {isOwner && (
              <Button
                variant="icon"
                size="sm"
                aria-label="Delete story"
                onClick={handleDelete}
                sx={{ color: "#ffffff", "&:hover": { color: "#f87171" } }}
              >
                <BsTrash />
              </Button>
            )}
            <Button
              variant="icon"
              size="sm"
              aria-label="Close story"
              onClick={onClose}
              sx={{ color: "#ffffff" }}
            >
              <BsX className="text-2xl" />
            </Button>
          </div>
        </div>
      </div>

      <div className="relative flex flex-1 items-center justify-center bg-black">
        <img
          src={activeStory.story_image}
          alt={activeStory.story_caption || `${activeGroup.user_nickname} story`}
          width={420}
          height={740}
          className="max-h-full w-full object-contain"
        />

        {hasPrev && (
          <Button
            variant="icon"
            size="sm"
            aria-label="Previous story"
            onClick={handlePrev}
            sx={{
              position: "absolute",
              left: 8,
              top: "50%",
              transform: "translateY(-50%)",
              backgroundColor: "rgba(0, 0, 0, 0.55)",
              color: "#ffffff",
              "&:hover": { backgroundColor: "rgba(0, 0, 0, 0.8)" },
            }}
          >
            <BsChevronLeft />
          </Button>
        )}

        {hasNext && (
          <Button
            variant="icon"
            size="sm"
            aria-label="Next story"
            onClick={handleNext}
            sx={{
              position: "absolute",
              right: 8,
              top: "50%",
              transform: "translateY(-50%)",
              backgroundColor: "rgba(0, 0, 0, 0.55)",
              color: "#ffffff",
              "&:hover": { backgroundColor: "rgba(0, 0, 0, 0.8)" },
            }}
          >
            <BsChevronRight />
          </Button>
        )}
      </div>

      {activeStory.story_caption && (
        <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-black/85 via-black/50 to-transparent px-4 pt-8 pb-5">
          <p className="whitespace-pre-line break-words text-center text-sm text-white">
            {activeStory.story_caption}
          </p>
        </div>
      )}
    </Modal>
  );
};

export default StoryViewerModal;

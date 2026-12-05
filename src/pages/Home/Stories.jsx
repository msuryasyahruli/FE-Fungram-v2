import React, { useMemo, useState } from "react";
import { FaPlus } from "react-icons/fa6";
import Avatar from "../../components/Avatar/Avatar";
import Button from "../../components/Button/Button";
import CreateStoryModal from "../../components/Modal/CreateStoryModal";
import StoryViewerModal from "../../components/Modal/StoryViewerModal";
import { useStories, useUser } from "../../config/redux/hooks";
import { getUserId } from "../../config/storage";

const Stories = () => {
  const currentUserId = getUserId();
  const [refetchKey, setRefetchKey] = useState(0);
  const [createOpen, setCreateOpen] = useState(false);
  const [viewerIndex, setViewerIndex] = useState(null);

  const { data: currentUser } = useUser();
  const { stories, isLoading } = useStories(refetchKey);

  const groupedStories = useMemo(() => {
    const map = new Map();
    stories.forEach((story) => {
      if (!map.has(story.user_id)) {
        map.set(story.user_id, {
          user_id: story.user_id,
          user_nickname: story.user_nickname,
          user_photo: story.user_photo,
          is_verified_badge: story.is_verified_badge,
          stories: [],
        });
      }
      map.get(story.user_id).stories.push(story);
    });

    const groups = Array.from(map.values());
    groups.sort((a, b) => {
      if (a.user_id === currentUserId) return -1;
      if (b.user_id === currentUserId) return 1;
      return 0;
    });
    return groups;
  }, [stories, currentUserId]);

  const ownGroupIndex = groupedStories.findIndex(
    (g) => g.user_id === currentUserId,
  );
  const hasOwnStory = ownGroupIndex !== -1;

  const refreshStories = () => setRefetchKey((n) => n + 1);

  return (
    <section
      aria-label="Stories"
      className="my-3 w-full max-w-[500px] border-b border-gray-200 pb-3 dark:border-gray-800 2sm:px-2"
    >
      <div className="no-scrollbar flex items-start gap-3 overflow-x-auto py-1.5">
        <div className="flex w-16 flex-shrink-0 flex-col items-center gap-1">
          <div className="relative">
            <Button
              variant="icon"
              aria-label={hasOwnStory ? "View your story" : "Add your story"}
              onClick={() =>
                hasOwnStory
                  ? setViewerIndex(ownGroupIndex)
                  : setCreateOpen(true)
              }
              sx={{
                p: 0,
                borderRadius: "9999px",
                border: hasOwnStory
                  ? "2px solid #0095F6"
                  : "2px solid transparent",
              }}
            >
              <Avatar
                src={currentUser?.user_photo}
                size={56}
                alt={currentUser?.user_nickname || "Your story"}
              />
            </Button>
            {!hasOwnStory && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-0.5 -right-0.5 flex h-[22px] w-[22px] items-center justify-center rounded-full border-2 border-white bg-[#0095F6] text-white dark:border-[#111318]"
              >
                <FaPlus className="text-xs" />
              </span>
            )}
          </div>
          <span className="w-full truncate text-center text-xs text-gray-700 dark:text-gray-300">
            Your story
          </span>
        </div>

        {hasOwnStory && (
          <div className="flex w-16 flex-shrink-0 flex-col items-center gap-1">
            <Button
              variant="icon"
              aria-label="Create new story"
              onClick={() => setCreateOpen(true)}
              sx={{
                width: 56,
                height: 56,
                minWidth: 56,
                minHeight: 56,
                p: 0,
                borderRadius: "9999px",
                border: "1.5px dashed #9ca3af",
              }}
            >
              <FaPlus className="text-lg text-[#0095F6]" />
            </Button>
            <span className="w-full truncate text-center text-xs text-gray-700 dark:text-gray-300">
              Add story
            </span>
          </div>
        )}

        {isLoading && groupedStories.length === 0
          ? Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="flex w-16 flex-shrink-0 animate-pulse flex-col items-center gap-1.5"
              >
                <div className="h-14 w-14 rounded-full bg-gray-200 dark:bg-gray-800" />
                <div className="h-2.5 w-12 rounded bg-gray-200 dark:bg-gray-800" />
              </div>
            ))
          : groupedStories
              .filter((group) => group.user_id !== currentUserId)
              .map((group) => {
                const idx = groupedStories.findIndex(
                  (g) => g.user_id === group.user_id,
                );
                return (
                  <div
                    key={group.user_id}
                    className="flex w-16 flex-shrink-0 flex-col items-center gap-1"
                  >
                    <Button
                      variant="icon"
                      aria-label={`View ${group.user_nickname} story`}
                      onClick={() => setViewerIndex(idx)}
                      sx={{
                        p: 0,
                        borderRadius: "9999px",
                        border: "2px solid #0095F6",
                      }}
                    >
                      <Avatar
                        src={group.user_photo}
                        size={56}
                        alt={group.user_nickname}
                      />
                    </Button>
                    <span className="w-full truncate text-center text-xs text-gray-700 dark:text-gray-300">
                      {group.user_nickname}
                    </span>
                  </div>
                );
              })}
      </div>

      <CreateStoryModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreated={refreshStories}
      />

      <StoryViewerModal
        open={viewerIndex !== null}
        groups={groupedStories}
        initialGroupIndex={viewerIndex ?? 0}
        onClose={() => setViewerIndex(null)}
        onDeleted={refreshStories}
      />
    </section>
  );
};

export default Stories;

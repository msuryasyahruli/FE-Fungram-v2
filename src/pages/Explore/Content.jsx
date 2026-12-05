import React from "react";
import Search from "../Search/Index";
import InfiniteScroll from "react-infinite-scroll-component";
import PostGrid from "../../components/PostGrid/PostGrid";
import Spinner from "../../components/Spinner/Spinner";
import ErrorState from "../../components/ErrorState/ErrorState";
import { usePaginatedPosts } from "../../config/redux/hooks";

const Content = () => {
  const { posts, isLoading, isError, hasMore, loadMore, retry } =
    usePaginatedPosts(12, 12);

  return (
    <>
      <div className="minmd:hidden">
        <Search showAllUsers={false} />
      </div>
      <div className="flex w-full justify-center">
        <div className="w-full max-w-[60rem] minmd:px-6 minmd:py-6">
          {isError && posts.length === 0 ? (
            <ErrorState
              title="Failed to load posts."
              error={isError}
              onRetry={retry}
              className="py-16"
            />
          ) : isLoading ? (
            <PostGrid posts={[]} isLoading showEmpty={false} className="md:py-2" />
          ) : (
            <>
              <InfiniteScroll
                dataLength={posts.length}
                next={loadMore}
                hasMore={hasMore}
                scrollThreshold="200px"
                style={{ overflow: "visible" }}
                loader={<Spinner />}
                endMessage={
                  posts.length > 0 ? (
                    <p className="py-4 text-center text-xs text-gray-500 dark:text-gray-400">
                      You've reached the end.
                    </p>
                  ) : null
                }
              >
                <PostGrid
                  posts={posts}
                  isLoading={false}
                  showEmpty
                  className="md:py-2"
                />
              </InfiniteScroll>
              {isError && posts.length > 0 && (
                <ErrorState
                  title="Failed to load more posts."
                  error={isError}
                  onRetry={loadMore}
                  className="py-4"
                />
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Content;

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
        <Search />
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
          ) : (
            <InfiniteScroll
              dataLength={posts.length}
              next={loadMore}
              hasMore={hasMore}
              loader={<Spinner />}
            >
              <PostGrid
                posts={posts}
                isLoading={isLoading}
                showEmpty={!isLoading}
                className="md:py-2"
              />
            </InfiniteScroll>
          )}
        </div>
      </div>
    </>
  );
};

export default Content;

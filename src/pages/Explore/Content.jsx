import React from "react";
import Search from "../Search/Index";
import InfiniteScroll from "react-infinite-scroll-component";
import PostGrid from "../../components/PostGrid/PostGrid";
import Spinner from "../../components/Spinner/Spinner";
import Button from "../../components/Button/Button";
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
        <div className="w-full max-w-[60rem] minmd:px-6">
          {isError && posts.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-sm font-medium text-gray-800 dark:text-gray-100">
                Failed to load posts.
              </p>
              <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
                {typeof isError === "string"
                  ? isError
                  : "Please check your connection and try again."}
              </p>
              <Button
                variant="secondary"
                size="sm"
                onClick={retry}
                sx={{ mt: 2 }}
              >
                Try again
              </Button>
            </div>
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

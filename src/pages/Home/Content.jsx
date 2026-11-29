import React from "react";
import CardSection from "../../components/Skeleton/CardSection";
import Spinner from "../../components/Spinner/Spinner";
import Button from "../../components/Button/Button";
import InfiniteScroll from "react-infinite-scroll-component";
import Card from "./Card";
import { usePaginatedPosts } from "../../config/redux/hooks";

const Content = () => {
  const { posts, isLoading, isError, hasMore, loadMore, retry } =
    usePaginatedPosts(5, 5);

  if (isError && posts.length === 0) {
    return (
      <section className="w-full max-w-[500px] py-12 text-center">
        <p className="text-sm font-medium text-gray-800 dark:text-gray-100">
          Failed to load feed.
        </p>
        <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
          {typeof isError === "string"
            ? isError
            : "Please check your connection and try again."}
        </p>
        <Button variant="secondary" size="sm" onClick={retry} sx={{ mt: 2 }}>
          Try again
        </Button>
      </section>
    );
  }

  return (
    <section className="w-full max-w-[500px]">
      {isLoading ? (
        <CardSection />
      ) : (
        <InfiniteScroll
          dataLength={posts.length}
          next={loadMore}
          hasMore={hasMore}
          loader={<Spinner />}
        >
          <div>
            {posts.map((post, index) => (
              <Card post={post} key={post.post_id ?? index} />
            ))}
          </div>
        </InfiniteScroll>
      )}
    </section>
  );
};

export default Content;

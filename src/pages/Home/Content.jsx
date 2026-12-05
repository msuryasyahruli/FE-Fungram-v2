import React from "react";
import CardSection from "../../components/Skeleton/CardSection";
import Spinner from "../../components/Spinner/Spinner";
import ErrorState from "../../components/ErrorState/ErrorState";
import InfiniteScroll from "react-infinite-scroll-component";
import Card from "./Card";
import { usePaginatedPosts } from "../../config/redux/hooks";

const Content = () => {
  const { posts, isLoading, isError, hasMore, loadMore, retry } =
    usePaginatedPosts(5, 5);

  if (isError && posts.length === 0) {
    return (
      <section className="w-full max-w-[500px]">
        <ErrorState
          title="Failed to load feed."
          error={isError}
          onRetry={retry}
        />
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
          scrollThreshold="200px"
          style={{ overflow: "visible" }}
          loader={<Spinner />}
        >
          <div>
            {posts.map((post, index) => (
              <Card
                post={post}
                key={post.post_id ?? index}
                onDeleted={retry}
              />
            ))}
          </div>
        </InfiniteScroll>
      )}
    </section>
  );
};

export default Content;

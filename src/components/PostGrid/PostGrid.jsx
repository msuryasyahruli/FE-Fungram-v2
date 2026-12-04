import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaImages } from "react-icons/fa6";
import classNames from "classnames";
import noPostsImg from "../../assets/image/noposts.png";

const PostGrid = ({
  posts = [],
  isLoading = false,
  showEmpty = true,
  className,
}) => {
  const location = useLocation();

  if (isLoading && posts.length === 0) {
    return (
      <div className={classNames("py-6 md:py-2 w-full justify-center flex", className)}>
        <div className="grid grid-cols-3 gap-1.5 sm:gap-0.5 max-w-[60rem] w-full animate-pulse">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="aspect-square bg-gray-200 dark:bg-gray-800" />
          ))}
        </div>
      </div>
    );
  }

  if (showEmpty && posts.length === 0) {
    return (
      <div className={classNames("py-6 md:py-2 w-full justify-center flex", className)}>
        <div className="grid max-w-[60rem] minmd:px-24">
          <img src={noPostsImg} alt="no posts" />
        </div>
      </div>
    );
  }

  return (
    <div className={classNames("py-6 md:py-2 w-full justify-center flex", className)}>
      <div className="grid grid-cols-3 gap-1.5 sm:gap-0.5 max-w-[60rem] w-full">
        {posts.map((post, index) => {
          const thumb = post.post_images?.[0] || post.post_image;
          const isMulti = (post.post_images?.length || 0) > 1;
          return (
            <Link
              key={post.post_id ?? index}
              to={`/p/${post.post_id}`}
              state={{ background: location }}
              className="relative block aspect-square overflow-hidden bg-black/5"
            >
              <img
                src={thumb}
                alt={post.post_captions || "Post thumbnail"}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              {isMulti && (
                <span
                  aria-label="Multiple images"
                  className="pointer-events-none absolute top-2 right-2 rounded bg-black/50 p-1 text-xs text-white"
                >
                  <FaImages />
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default PostGrid;

import React from "react";
import { Link } from "react-router-dom";
import { FaRegCommentDots } from "react-icons/fa6";
import Button from "../../components/Button/Button";

const Index = () => {
  return (
    <div className="flex min-h-svh w-full items-center justify-center px-4 py-8">
      <div className="w-full max-w-md rounded-lg border border-gray-200 bg-white p-8 text-center dark:border-gray-800 dark:bg-[#181b21]">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-2xl text-gray-700 dark:bg-gray-800 dark:text-gray-200">
          <FaRegCommentDots aria-hidden="true" />
        </div>
        <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          Messages
        </h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          No conversations yet. Direct messaging is coming soon.
        </p>
        <div className="mt-5 flex justify-center gap-2">
          <Button variant="primary" size="sm" component={Link} to="/">
            Back to feed
          </Button>
          <Button variant="secondary" size="sm" component={Link} to="/explore">
            Browse posts
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Index;

import React from "react";

const SuggestedSection = () => {
  return (
    <>
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          role="status"
          className="flex max-w-sm animate-pulse items-center gap-2 py-2"
        >
          <div className="h-12 w-12 rounded-full bg-gray-200 dark:bg-gray-800" />
          <div>
            <div className="mb-2 h-3 w-24 rounded-full bg-gray-200 dark:bg-gray-800" />
            <div className="h-2.5 w-28 rounded-full bg-gray-200 dark:bg-gray-800" />
          </div>
        </div>
      ))}
    </>
  );
};

export default SuggestedSection;

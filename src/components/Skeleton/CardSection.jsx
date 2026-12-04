import React from "react";

const CardSection = () => {
  return (
    <>
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          role="status"
          className="w-full max-w-[500px] animate-pulse py-3"
        >
          <div className="flex items-center gap-2 pb-2 2sm:px-2">
            <div className="h-10 w-10 rounded-full bg-gray-200 dark:bg-gray-800" />
            <div className="h-3 w-24 rounded-full bg-gray-200 dark:bg-gray-800" />
          </div>
          <div className="aspect-square w-full bg-gray-200 dark:bg-gray-800 minsm:rounded-lg" />
          <div className="space-y-2 py-3 2sm:px-2">
            <div className="h-3 w-16 rounded-full bg-gray-200 dark:bg-gray-800" />
            <div className="h-2.5 w-full rounded-full bg-gray-200 dark:bg-gray-800" />
            <div className="h-2.5 w-3/4 rounded-full bg-gray-200 dark:bg-gray-800" />
          </div>
          <hr />
        </div>
      ))}
    </>
  );
};

export default CardSection;

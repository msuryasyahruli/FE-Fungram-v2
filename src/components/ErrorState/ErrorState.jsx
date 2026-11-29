import React from "react";
import Button from "../Button/Button";

const ErrorState = ({
  title = "Something went wrong.",
  error,
  onRetry,
  className = "py-12",
}) => (
  <div className={`text-center ${className}`}>
    <p className="text-sm font-medium text-gray-800 dark:text-gray-100">
      {title}
    </p>
    <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
      {typeof error === "string"
        ? error
        : "Please check your connection and try again."}
    </p>
    {onRetry && (
      <Button variant="secondary" size="sm" onClick={onRetry} sx={{ mt: 2 }}>
        Try again
      </Button>
    )}
  </div>
);

export default ErrorState;

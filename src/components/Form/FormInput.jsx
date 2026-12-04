import React from "react";
import { useFormContext } from "react-hook-form";
import classNames from "classnames";

const FormInput = ({
  name,
  label,
  rules,
  as = "input",
  type = "text",
  className,
  wrapperClassName,
  ...rest
}) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const error = errors?.[name];
  const inputId = rest.id || name;
  const Component = as;

  return (
    <div className={classNames("w-full", wrapperClassName)}>
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1 block text-left text-xs font-medium text-gray-700 dark:text-gray-300"
        >
          {label}
        </label>
      )}
      <Component
        id={inputId}
        type={as === "input" ? type : undefined}
        aria-invalid={error ? "true" : undefined}
        className={classNames(
          "w-full bg-transparent text-gray-900 dark:text-gray-100 border-b py-2.5 text-sm md:text-base outline-none transition-colors focus-visible:ring-2 focus-visible:ring-blue-500/40",
          as === "input" && "min-h-[44px]",
          error
            ? "border-red-500"
            : "border-gray-300 dark:border-gray-700 focus:border-blue-500",
          className,
        )}
        {...register(name, rules)}
        {...rest}
      />
      {error?.message && (
        <p role="alert" className="mt-1 text-left text-xs text-red-600">
          {error.message}
        </p>
      )}
    </div>
  );
};

export default FormInput;

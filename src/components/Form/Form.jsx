import React from "react";
import { FormProvider } from "react-hook-form";

const Form = ({ methods, onSubmit, className, children, ...rest }) => {
  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        noValidate
        className={className}
        {...rest}
      >
        {children}
      </form>
    </FormProvider>
  );
};

export default Form;

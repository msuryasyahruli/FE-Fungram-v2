import React from "react";
import { Link } from "react-router-dom";
import logoImg from "../../assets/image/FuntechGramLogoB.png";
import Button from "../Button/Button";
import Form from "../Form/Form";

const AuthLayout = ({
  methods,
  onSubmit,
  submitLabel,
  footerPrompt,
  footerLinkLabel,
  footerLinkTo,
  children,
}) => {
  const isSubmitting = methods.formState?.isSubmitting;

  return (
    <div className="grid min-h-svh items-center justify-center px-4 py-8">
      <div className="w-full max-w-sm text-center minsm:rounded-lg minsm:border minsm:border-gray-200 minsm:bg-white minsm:p-6 minsm:dark:border-gray-800 minsm:dark:bg-[#181b21]">
        <img
          src={logoImg}
          alt="Fungram"
          width={280}
          height={84}
          fetchPriority="high"
          className="mx-auto h-auto w-full max-w-[240px] px-8 py-6 dark:brightness-0 dark:invert"
        />
        <Form methods={methods} onSubmit={onSubmit}>
          <div className="flex flex-col gap-3">{children}</div>
          <Button
            type="submit"
            variant="primary"
            size="md"
            fullWidth
            loading={isSubmitting}
            sx={{ my: 3 }}
          >
            {submitLabel}
          </Button>
        </Form>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {footerPrompt}{" "}
          <Link
            to={footerLinkTo}
            className="font-medium text-[#0095F6] hover:underline"
          >
            {footerLinkLabel}
          </Link>
        </p>
      </div>
    </div>
  );
};

export default AuthLayout;

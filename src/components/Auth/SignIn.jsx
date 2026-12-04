import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { loginUser } from "../../config/redux/actions/userAction";
import AuthLayout from "./AuthLayout";
import FormInput from "../Form/FormInput";

const SignIn = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || "/";

  const methods = useForm({
    defaultValues: {
      user_email: "",
      user_password: "",
    },
    mode: "onTouched",
  });

  const handleLogin = async (values) => {
    try {
      const res = await loginUser(values);
      if (res?.statusCode === 201) {
        navigate(redirectTo, { replace: true });
      }
    } catch {
      // handled by toast in loginUser
    }
  };

  return (
    <AuthLayout
      methods={methods}
      onSubmit={handleLogin}
      submitLabel="Sign In"
      footerPrompt="Don’t have Funtechgram account?"
      footerLinkLabel="Register"
      footerLinkTo="/register"
    >
      <FormInput
        name="user_email"
        label="Email"
        type="email"
        placeholder="email@example.com"
        autoComplete="email"
        rules={{
          required: "Email is required",
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: "Invalid email address",
          },
        }}
      />
      <FormInput
        name="user_password"
        label="Password"
        type="password"
        placeholder="Enter your password"
        autoComplete="current-password"
        rules={{
          required: "Password is required",
        }}
      />
    </AuthLayout>
  );
};

export default SignIn;

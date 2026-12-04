import React from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { registerUser } from "../../config/redux/actions/userAction";
import AuthLayout from "./AuthLayout";
import FormInput from "../Form/FormInput";

const SignUp = () => {
  const navigate = useNavigate();

  const methods = useForm({
    defaultValues: {
      user_email: "",
      user_fullname: "",
      user_nickname: "",
      user_password: "",
    },
    mode: "onTouched",
  });

  const handleRegister = async (values) => {
    try {
      const res = await registerUser(values);
      if (res?.statusCode === 201) {
        navigate("/login");
      }
    } catch {
      // handled by toast in registerUser
    }
  };

  return (
    <AuthLayout
      methods={methods}
      onSubmit={handleRegister}
      submitLabel="Sign Up"
      footerPrompt="Already have Funtechgram account?"
      footerLinkLabel="Login"
      footerLinkTo="/login"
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
        name="user_fullname"
        label="Fullname"
        type="text"
        placeholder="Your name"
        autoComplete="name"
        rules={{
          required: "Fullname is required",
        }}
      />
      <FormInput
        name="user_nickname"
        label="Username"
        type="text"
        placeholder="Choose a username"
        autoComplete="username"
        rules={{
          required: "Username is required",
          minLength: {
            value: 3,
            message: "Username must be at least 3 characters",
          },
        }}
      />
      <FormInput
        name="user_password"
        label="Password"
        type="password"
        placeholder="At least 6 characters"
        autoComplete="new-password"
        rules={{
          required: "Password is required",
          minLength: {
            value: 6,
            message: "Password must be at least 6 characters",
          },
        }}
      />
    </AuthLayout>
  );
};

export default SignUp;

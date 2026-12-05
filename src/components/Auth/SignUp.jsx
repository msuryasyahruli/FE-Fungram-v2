import React from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { registerUser } from "../../config/redux/actions/userAction";
import AuthLayout from "./AuthLayout";
import FormInput from "../Form/FormInput";
import {
  DISPLAY_NAME_RULES,
  EMAIL_RULES,
  PASSWORD_SIGNUP_RULES,
  USERNAME_RULES,
} from "../../utils/validationRules";

const SignUp = () => {
  const navigate = useNavigate();

  const methods = useForm({
    defaultValues: {
      email: "",
      display_name: "",
      username: "",
      password: "",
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
        name="email"
        label="Email"
        type="email"
        placeholder="email@example.com"
        autoComplete="email"
        rules={EMAIL_RULES}
      />
      <FormInput
        name="display_name"
        label="Fullname"
        type="text"
        placeholder="Your name"
        autoComplete="name"
        rules={DISPLAY_NAME_RULES}
      />
      <FormInput
        name="username"
        label="Username"
        type="text"
        placeholder="Choose a username"
        autoComplete="username"
        rules={USERNAME_RULES}
      />
      <FormInput
        name="password"
        label="Password"
        type="password"
        placeholder="At least 6 characters"
        autoComplete="new-password"
        rules={PASSWORD_SIGNUP_RULES}
      />
    </AuthLayout>
  );
};

export default SignUp;

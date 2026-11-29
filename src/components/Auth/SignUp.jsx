import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { registerUser } from "../../config/redux/actions/userAction";
import logoImg from "../../assets/image/FuntechGramLogoB.png";
import Button from "../Button/Button";
import Form from "../Form/Form";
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

  const {
    formState: { isSubmitting },
  } = methods;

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
    <div className="grid justify-center items-center min-h-svh px-4">
      <div className="w-full max-w-96 p-3 text-center items-center">
        <img
          src={logoImg}
          alt="Fungram"
          width={280}
          height={84}
          fetchPriority="high"
          className="mx-auto p-10 h-auto w-full max-w-[280px] dark:brightness-0 dark:invert"
        />
        <Form methods={methods} onSubmit={handleRegister}>
          <div className="flex-col flex gap-3">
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
          </div>
          <Button
            type="submit"
            variant="primary"
            size="md"
            loading={isSubmitting}
            sx={{ my: 3, px: 4 }}
          >
            Sign Up
          </Button>
        </Form>
        <p>
          Already have Funtechgram account?{" "}
          <span>
            <Link
              to="/login"
              className="font-medium text-[#0095F6] hover:underline"
            >
              Login
            </Link>
          </span>
        </p>
      </div>
    </div>
  );
};

export default SignUp;

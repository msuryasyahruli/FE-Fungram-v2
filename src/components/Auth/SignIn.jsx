import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { loginUser } from "../../config/redux/actions/userAction";
import logoImg from "../../assets/image/FuntechGramLogoB.png";
import Button from "../Button/Button";
import Form from "../Form/Form";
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

  const {
    formState: { isSubmitting },
  } = methods;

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
        <Form methods={methods} onSubmit={handleLogin}>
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
              name="user_password"
              label="Password"
              type="password"
              placeholder="Enter your password"
              autoComplete="current-password"
              rules={{
                required: "Password is required",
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
            Sign In
          </Button>
        </Form>
        <p>
          Don’t have Funtechgram account?{" "}
          <span>
            <Link
              to="/register"
              className="font-medium text-[#0095F6] hover:underline"
            >
              Register
            </Link>
          </span>
        </p>
      </div>
    </div>
  );
};

export default SignIn;

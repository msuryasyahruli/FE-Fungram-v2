export const USERNAME_PATTERN = /^[a-zA-Z0-9._]+$/;

export const EMAIL_RULES = {
  required: "Email is required",
  maxLength: {
    value: 255,
    message: "Email must be at most 255 characters",
  },
  pattern: {
    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: "Invalid email address",
  },
};

export const DISPLAY_NAME_RULES = {
  required: "Fullname is required",
  validate: (val) => Boolean(val?.trim()) || "Fullname is required",
  maxLength: {
    value: 255,
    message: "Fullname must be at most 255 characters",
  },
};

export const USERNAME_RULES = {
  required: "Username is required",
  minLength: {
    value: 3,
    message: "Username must be at least 3 characters",
  },
  maxLength: {
    value: 16,
    message: "Username must be at most 16 characters",
  },
  pattern: {
    value: USERNAME_PATTERN,
    message:
      "Username can only contain letters, numbers, dots, and underscores",
  },
};

export const PASSWORD_SIGNUP_RULES = {
  required: "Password is required",
  minLength: {
    value: 6,
    message: "Password must be at least 6 characters",
  },
  maxLength: {
    value: 128,
    message: "Password must be at most 128 characters",
  },
};

export const MESSAGE_BODY_RULES = {
  validate: (val) => Boolean(val?.trim()),
  maxLength: {
    value: 4000,
    message: "Message must be at most 4000 characters",
  },
};

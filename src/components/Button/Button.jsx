import React, { forwardRef } from "react";
import {
  Button as MuiButton,
  CircularProgress,
  IconButton as MuiIconButton,
} from "@mui/material";
import classNames from "classnames";

const VARIANT_STYLES = {
  primary: {
    backgroundColor: "#0095F6",
    color: "#FFFFFF",
    "&:hover": {
      backgroundColor: "#1877F2",
      boxShadow: "none",
    },
    "&.Mui-disabled": {
      backgroundColor: "#0095F6",
      color: "#FFFFFF",
      opacity: 0.5,
    },
  },
  secondary: (theme) => ({
    backgroundColor: theme.palette.mode === "dark" ? "#262b36" : "#EFEFEF",
    color: theme.palette.mode === "dark" ? "#F3F4F6" : "#262626",
    "&:hover": {
      backgroundColor: theme.palette.mode === "dark" ? "#323846" : "#DBDBDB",
      boxShadow: "none",
    },
    "&.Mui-disabled": {
      backgroundColor: theme.palette.mode === "dark" ? "#262b36" : "#EFEFEF",
      color: theme.palette.mode === "dark" ? "#F3F4F6" : "#262626",
      opacity: 0.5,
    },
  }),
  danger: {
    backgroundColor: "#ED4956",
    color: "#FFFFFF",
    "&:hover": {
      backgroundColor: "#DC2626",
      boxShadow: "none",
    },
    "&.Mui-disabled": {
      backgroundColor: "#ED4956",
      color: "#FFFFFF",
      opacity: 0.5,
    },
  },
  outline: (theme) => ({
    backgroundColor: "transparent",
    color: theme.palette.mode === "dark" ? "#F3F4F6" : "#262626",
    border:
      theme.palette.mode === "dark" ? "1px solid #374151" : "1px solid #DBDBDB",
    "&:hover": {
      backgroundColor:
        theme.palette.mode === "dark" ? "rgba(255, 255, 255, 0.06)" : "#FAFAFA",
      borderColor: theme.palette.mode === "dark" ? "#4B5563" : "#C7C7C7",
      boxShadow: "none",
    },
    "&.Mui-disabled": {
      borderColor: theme.palette.mode === "dark" ? "#2D3340" : "#E5E5E5",
      color: "#9CA3AF",
    },
  }),
  ghost: {
    backgroundColor: "transparent",
    color: "#0095F6",
    "&:hover": {
      backgroundColor: "rgba(0, 149, 246, 0.12)",
      boxShadow: "none",
    },
    "&.Mui-disabled": {
      color: "#9CA3AF",
    },
  },
};

const SIZE_STYLES = {
  sm: {
    px: 1.5,
    py: 0.5,
    fontSize: "0.8125rem",
    minHeight: 32,
    "@media (max-width: 767px)": {
      minHeight: 44,
    },
  },
  md: {
    px: 2.5,
    py: 0.875,
    fontSize: "0.875rem",
    minHeight: 38,
    "@media (max-width: 767px)": {
      minHeight: 44,
    },
  },
  lg: {
    px: 3.5,
    py: 1.125,
    fontSize: "0.9375rem",
    minHeight: 44,
  },
};

const BASE_STYLES = {
  textTransform: "none",
  fontWeight: 600,
  borderRadius: "6px",
  boxShadow: "none",
  lineHeight: 1.25,
  minWidth: "auto",
  transition:
    "background-color 150ms ease, border-color 150ms ease, opacity 150ms ease, transform 120ms ease",
  "&:active:not(:disabled)": {
    transform: "scale(0.98)",
  },
};

const ICON_BASE_STYLES = {
  color: "inherit",
  padding: "4px",
  "@media (max-width: 767px)": {
    minWidth: 44,
    minHeight: 44,
  },
  "&:hover": {
    backgroundColor: "rgba(0, 0, 0, 0.05)",
  },
};

const Button = forwardRef(
  (
    {
      children,
      variant = "primary",
      size = "md",
      loading = false,
      disabled = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      type = "button",
      className,
      sx,
      ...rest
    },
    ref,
  ) => {
    const isDisabled = disabled || loading;
    const extraSx = Array.isArray(sx) ? sx : sx ? [sx] : [];

    if (variant === "icon") {
      return (
        <MuiIconButton
          ref={ref}
          type={rest.component ? undefined : type}
          size={size === "lg" ? "large" : size === "sm" ? "small" : "medium"}
          disabled={isDisabled}
          aria-busy={loading || undefined}
          className={classNames(className)}
          sx={[ICON_BASE_STYLES, ...extraSx]}
          {...rest}
        >
          {loading ? <CircularProgress size={16} color="inherit" /> : children}
        </MuiIconButton>
      );
    }

    const variantSx = VARIANT_STYLES[variant] || VARIANT_STYLES.primary;
    const sizeSx = SIZE_STYLES[size] || SIZE_STYLES.md;

    return (
      <MuiButton
        ref={ref}
        type={rest.component ? undefined : type}
        disableElevation
        fullWidth={fullWidth}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        startIcon={
          loading ? <CircularProgress size={16} color="inherit" /> : leftIcon
        }
        endIcon={!loading ? rightIcon : undefined}
        className={classNames(className)}
        sx={[BASE_STYLES, variantSx, sizeSx, ...extraSx]}
        {...rest}
      >
        {children}
      </MuiButton>
    );
  },
);

Button.displayName = "Button";

export default Button;

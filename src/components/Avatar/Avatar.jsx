import React from "react";
import { Avatar as MuiAvatar } from "@mui/material";
import classNames from "classnames";
import defaultProfileImg from "../../assets/image/default_profile_1795948406696.jpg";

const SIZE_MAP = {
  sm: 36,
  md: 40,
  lg: 48,
  xl: 128,
};

const Avatar = ({
  src,
  alt = "profile",
  size = "md",
  className,
  sx,
  ...rest
}) => {
  const dimension = typeof size === "number" ? size : SIZE_MAP[size] || SIZE_MAP.md;
  const extraSx = Array.isArray(sx) ? sx : sx ? [sx] : [];

  return (
    <MuiAvatar
      src={src || defaultProfileImg}
      alt={alt}
      className={classNames(className)}
      sx={[{ width: dimension, height: dimension }, ...extraSx]}
      {...rest}
    />
  );
};

export default Avatar;

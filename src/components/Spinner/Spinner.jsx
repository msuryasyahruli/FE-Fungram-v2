import React from "react";
import { CircularProgress } from "@mui/material";
import classNames from "classnames";

const Spinner = ({ size = 28, className }) => (
  <div
    className={classNames("flex justify-center py-2", className)}
    role="status"
    aria-label="Loading"
  >
    <CircularProgress size={size} />
  </div>
);

export default Spinner;

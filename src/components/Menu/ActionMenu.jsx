import React, { useState } from "react";
import { Menu, MenuItem } from "@mui/material";
import { BsThreeDots } from "react-icons/bs";
import Button from "../Button/Button";

const ActionMenu = ({
  items = [],
  id = "action-menu",
  container,
  ariaLabel = "More options",
  icon = <BsThreeDots />,
}) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleItemClick = (item) => {
    handleClose();
    item.onClick?.();
  };

  return (
    <>
      <Button
        variant="icon"
        aria-label={ariaLabel}
        aria-controls={open ? id : undefined}
        aria-expanded={open ? "true" : undefined}
        aria-haspopup="true"
        onClick={(e) => setAnchorEl(e.currentTarget)}
      >
        {icon}
      </Button>
      <Menu
        id={id}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        container={container}
      >
        {items.map((item, idx) => (
          <MenuItem
            key={item.key ?? item.label ?? idx}
            disabled={item.disabled}
            onClick={() => handleItemClick(item)}
            sx={
              item.destructive
                ? { color: "#ef4444", fontWeight: 600 }
                : undefined
            }
          >
            {item.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};

export default ActionMenu;

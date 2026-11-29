import React from "react";
import ActionMenu from "./ActionMenu";
import { confirmModal } from "../Modal/AlertModal";
import { deletePost } from "../../config/redux/actions/postAction";
import Toast from "../../config/toast";

const copyPostLink = async (id) => {
  const url = `${window.location.origin}/p/${id}`;
  try {
    await navigator.clipboard.writeText(url);
    Toast.fire({ icon: "success", title: "Post link copied" });
  } catch {
    Toast.fire({ icon: "info", title: url });
  }
};

const MenuPost = ({
  id,
  isOwner = true,
  container,
  onDelete,
  onDeleted,
  menuId,
}) => {
  const handleDefaultDelete = async () => {
    const confirmed = await confirmModal({
      title: "Delete post?",
      text: "This action cannot be undone.",
    });
    if (confirmed) {
      const deleted = await deletePost(id);
      if (deleted) {
        onDeleted?.();
      }
    }
  };

  const items = [
    {
      key: "copy-link",
      label: "Copy link",
      onClick: () => copyPostLink(id),
    },
    ...(isOwner
      ? [
          {
            key: "delete",
            label: "Delete",
            destructive: true,
            onClick: onDelete || handleDefaultDelete,
          },
        ]
      : []),
  ];

  return (
    <ActionMenu
      id={menuId || `post-menu-${id ?? "default"}`}
      container={container}
      items={items}
    />
  );
};

export default MenuPost;

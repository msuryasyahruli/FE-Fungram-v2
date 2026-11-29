import React, { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { FaCircleXmark } from "react-icons/fa6";
import Swal from "sweetalert2";
import classNames from "classnames";
import Button from "../Button/Button";

const Modal = forwardRef(
  (
    {
      open = true,
      onClose,
      ariaLabel = "Modal",
      showCloseButton = true,
      closeOnBackdrop = true,
      contentClassName,
      children,
    },
    ref,
  ) => {
    const internalRef = useRef(null);

    useImperativeHandle(ref, () => internalRef.current, []);

    useEffect(() => {
      const dialog = internalRef.current;
      if (!dialog) return;

      if (open && !dialog.open) {
        dialog.showModal();
      } else if (!open && dialog.open) {
        dialog.close();
      }

      return () => {
        if (dialog.open) {
          dialog.close();
        }
      };
    }, [open]);

    if (!open) return null;

    return (
      <dialog
        ref={internalRef}
        aria-label={ariaLabel}
        className="fixed inset-0 w-full h-svh max-w-none max-h-none m-0 p-0 border-0 bg-transparent overflow-hidden overscroll-contain open:flex justify-center items-center backdrop:bg-black/55"
        onCancel={(e) => {
          e.preventDefault();
          if (Swal.isVisible()) return;
          onClose?.();
        }}
        onClick={(e) => {
          if (closeOnBackdrop && e.target === e.currentTarget) {
            onClose?.();
          }
        }}
      >
        {showCloseButton && onClose && (
          <Button
            variant="icon"
            className="md:!hidden"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            aria-label={`Close ${ariaLabel.toLowerCase()}`}
            sx={{
              position: "fixed",
              top: 16,
              right: 16,
              fontSize: "2.25rem",
              color: "#ffffff",
              "&:hover": {
                color: "#e5e7eb",
                backgroundColor: "transparent",
              },
            }}
          >
            <FaCircleXmark />
          </Button>
        )}

        <div
          className={classNames(
            "bg-white dark:bg-[#181b21] dark:text-gray-100 overflow-hidden",
            contentClassName,
          )}
          onClick={(e) => e.stopPropagation()}
        >
          {children}
        </div>
      </dialog>
    );
  },
);

Modal.displayName = "Modal";

export default Modal;

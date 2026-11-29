import Swal from "sweetalert2";

const BUTTON_BASE_CLASS =
  "w-full py-3 text-sm hover:bg-gray-50 active:bg-gray-100 dark:hover:bg-gray-800 dark:active:bg-gray-700 border-t border-gray-200 dark:border-gray-700 transition-colors focus:outline-none";

const buildCustomClass = ({ hasText, confirmClassName }) => ({
  popup:
    "!w-[320px] !max-w-[90vw] !rounded-lg !p-0 !overflow-hidden !shadow-xl !bg-white dark:!bg-[#181b21]",
  title: hasText
    ? "!pt-6 !px-6 !pb-1 !text-base !font-semibold !text-gray-900 dark:!text-gray-100"
    : "!py-6 !px-6 !text-base !font-semibold !text-gray-900 dark:!text-gray-100",
  htmlContainer: "!m-0 !px-6 !pt-1 !pb-5 !text-sm !text-gray-600 dark:!text-gray-300",
  actions: "!w-full !flex !flex-col !m-0 !p-0 !gap-0",
  confirmButton: `${BUTTON_BASE_CLASS} ${confirmClassName}`,
  cancelButton: `${BUTTON_BASE_CLASS} font-normal text-gray-800 dark:text-gray-200`,
});

const BaseModal = Swal.mixin({
  buttonsStyling: false,
  backdrop: "rgba(0, 0, 0, 0.65)",
});

export const confirmModal = async ({
  title,
  text,
  confirmText = "Delete",
  cancelText = "Cancel",
  destructive = true,
  target,
}) => {
  const activeModal = target || document.querySelector("dialog:modal");
  const result = await BaseModal.fire({
    ...(activeModal ? { target: activeModal } : {}),
    title,
    text,
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: cancelText,
    customClass: buildCustomClass({
      hasText: Boolean(text),
      confirmClassName: `font-bold ${
        destructive ? "text-red-500" : "text-blue-500"
      }`,
    }),
  });
  return result.isConfirmed;
};

export const alertModal = ({ title, text, confirmText = "OK", target }) => {
  const activeModal = target || document.querySelector("dialog:modal");
  return BaseModal.fire({
    ...(activeModal ? { target: activeModal } : {}),
    title,
    text,
    confirmButtonText: confirmText,
    customClass: buildCustomClass({
      hasText: Boolean(text),
      confirmClassName: "font-semibold text-blue-500",
    }),
  });
};

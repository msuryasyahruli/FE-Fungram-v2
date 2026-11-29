import Swal from "sweetalert2";

const ICON_COLORS = {
  success: "#22c55e",
  error: "#ef4444",
  warning: "#f59e0b",
  info: "#38bdf8",
};

const BaseToast = Swal.mixin({
  toast: true,
  position: "top",
  showConfirmButton: false,
  timer: 2000,
  timerProgressBar: true,
  background: "#262626",
  color: "#ffffff",
  customClass: {
    popup:
      "!flex !items-center !gap-2 !w-auto !max-w-[90vw] !rounded-full !px-4 !py-2.5 !shadow-lg !border !border-white/10",
    title: "!m-0 !p-0 !text-sm !font-medium !text-white",
    icon: "!m-0 !scale-75",
    timerProgressBar: "!bg-white/40 !h-0.5",
  },
  didOpen: (toast) => {
    toast.addEventListener("mouseenter", Swal.stopTimer);
    toast.addEventListener("mouseleave", Swal.resumeTimer);
  },
});

const Toast = {
  fire: (options = {}) => {
    const activeModal = document.querySelector("dialog:modal");
    const iconColor = options.iconColor || ICON_COLORS[options.icon];
    return BaseToast.fire({
      ...(activeModal ? { target: activeModal } : {}),
      ...(iconColor ? { iconColor } : {}),
      ...options,
    });
  },
};

export default Toast;

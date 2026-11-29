export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png"];
export const MAX_IMAGE_BYTES = 2 * 1024 * 1024;

export const validateImageFile = (file, sizeLabel = "Image") => {
  if (!file) {
    return { ok: false, title: "No file selected", text: "Please choose an image." };
  }

  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return {
      ok: false,
      title: "Unsupported format",
      text: "Only JPG, JPEG, and PNG images are allowed.",
    };
  }

  if (file.size > MAX_IMAGE_BYTES) {
    return {
      ok: false,
      title: "File too large",
      text: `${sizeLabel} must be 2MB or smaller.`,
    };
  }

  return { ok: true };
};

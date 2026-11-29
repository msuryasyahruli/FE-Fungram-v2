import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { BsImages, BsX } from "react-icons/bs";
import Modal from "./Modal";
import Button from "../Button/Button";
import Form from "../Form/Form";
import FormInput from "../Form/FormInput";
import { alertModal } from "./AlertModal";
import { createStory } from "../../config/redux/actions/storyAction";

const MAX_FILE_BYTES = 2 * 1024 * 1024;
const MAX_CAPTION_LENGTH = 200;
const ALLOWED_TYPES = ["image/jpeg", "image/jpg", "image/png"];

const CreateStoryModal = ({ open, onClose, onCreated }) => {
  const modalRef = useRef(null);
  const fileInputRef = useRef(null);
  const [photoFile, setPhotoFile] = useState(null);
  const [preview, setPreview] = useState("");

  const methods = useForm({
    defaultValues: { story_caption: "" },
  });
  const {
    watch,
    reset,
    formState: { isSubmitting },
  } = methods;
  const captionValue = watch("story_caption") || "";

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const clearState = () => {
    if (preview) URL.revokeObjectURL(preview);
    setPhotoFile(null);
    setPreview("");
    reset();
  };

  const handleClose = () => {
    clearState();
    onClose?.();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      alertModal({
        target: modalRef.current || undefined,
        title: "Unsupported format",
        text: "Only JPG, JPEG, and PNG images are allowed.",
      });
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      alertModal({
        target: modalRef.current || undefined,
        title: "File too large",
        text: "Story image must be 2MB or smaller.",
      });
      return;
    }

    if (preview) URL.revokeObjectURL(preview);
    setPhotoFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (values) => {
    if (!photoFile) return;
    const created = await createStory(photoFile, values.story_caption);
    if (created) {
      clearState();
      onCreated?.();
      onClose?.();
    }
  };

  return (
    <Modal
      ref={modalRef}
      open={open}
      onClose={handleClose}
      ariaLabel="Create story"
      contentClassName="w-full max-w-md mx-4 rounded-lg border border-gray-200 dark:border-gray-800"
    >
      <Form methods={methods} onSubmit={handleSubmit}>
        <header className="flex h-12 items-center justify-between border-b border-gray-200 px-4 dark:border-gray-800">
          <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">
            Add to story
          </h2>
          <Button
            variant="icon"
            size="sm"
            aria-label="Close"
            onClick={handleClose}
          >
            <BsX className="text-xl" />
          </Button>
        </header>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/jpg,image/png"
          className="hidden"
          onChange={handleFileChange}
        />

        <div className="space-y-4 p-4">
          {preview ? (
            <div className="relative aspect-[9/14] max-h-80 w-full overflow-hidden rounded-lg bg-black">
              <img
                src={preview}
                alt="Story preview"
                width={360}
                height={560}
                className="h-full w-full object-contain"
              />
              <Button
                variant="secondary"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
                sx={{ position: "absolute", bottom: 10, right: 10 }}
              >
                Change photo
              </Button>
            </div>
          ) : (
            <div className="flex min-h-[240px] flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-gray-300 bg-gray-50 p-6 text-center dark:border-gray-700 dark:bg-[#14171d]">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-200 text-2xl text-gray-700 dark:bg-gray-800 dark:text-gray-200">
                <BsImages aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800 dark:text-gray-100">
                  Choose a photo for your story
                </p>
                <p className="mt-0.5 text-xs text-gray-600 dark:text-gray-400">
                  JPG or PNG, max 2MB. Visible for 24 hours.
                </p>
              </div>
              <Button
                variant="primary"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
              >
                Select photo
              </Button>
            </div>
          )}

          <div>
            <FormInput
              name="story_caption"
              label="Caption (optional)"
              placeholder="Add a short caption..."
              maxLength={MAX_CAPTION_LENGTH}
            />
            <p className="mt-1 text-right text-xs text-gray-600 dark:text-gray-400">
              {captionValue.length} / {MAX_CAPTION_LENGTH}
            </p>
          </div>

          <div className="flex justify-end gap-2 border-t border-gray-200 pt-3 dark:border-gray-800">
            <Button variant="secondary" size="sm" onClick={handleClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              loading={isSubmitting}
              disabled={!photoFile}
            >
              Share story
            </Button>
          </div>
        </div>
      </Form>
    </Modal>
  );
};

export default CreateStoryModal;

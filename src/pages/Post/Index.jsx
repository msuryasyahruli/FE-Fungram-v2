import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { BsImages, BsPlusLg, BsTrash, BsX } from "react-icons/bs";
import { alertModal } from "../../components/Modal/AlertModal";
import { createPost } from "../../config/redux/actions/postAction";
import { useUser } from "../../config/redux/hooks";
import { getUserNick } from "../../config/storage";
import Avatar from "../../components/Avatar/Avatar";
import CarouselImg from "../../components/Carousel/CarouselImg";
import Button from "../../components/Button/Button";
import Form from "../../components/Form/Form";
import FormInput from "../../components/Form/FormInput";

const MAX_IMAGES = 10;
const MAX_FILE_BYTES = 2 * 1024 * 1024;
const MAX_CAPTION_LENGTH = 2200;
const ALLOWED_TYPES = ["image/jpeg", "image/jpg", "image/png"];

const Index = () => {
  const navigate = useNavigate();
  const { data: user } = useUser();
  const displayNick = user?.user_nickname || getUserNick();

  const methods = useForm({
    defaultValues: {
      post_captions: "",
    },
  });

  const {
    watch,
    reset,
    formState: { isSubmitting },
  } = methods;
  const captionValue = watch("post_captions") || "";

  const [items, setItems] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef(null);
  const itemsRef = useRef(items);
  itemsRef.current = items;

  useEffect(() => {
    return () => {
      itemsRef.current.forEach((item) => URL.revokeObjectURL(item.preview));
    };
  }, []);

  const openFilePicker = () => {
    inputRef.current?.click();
  };

  const addFiles = (fileList) => {
    const incoming = Array.from(fileList || []);
    if (incoming.length === 0) return;

    const invalidType = incoming.find(
      (file) => !ALLOWED_TYPES.includes(file.type),
    );
    if (invalidType) {
      alertModal({
        title: "Unsupported format",
        text: "Only JPG, JPEG, and PNG images are allowed.",
      });
      return;
    }

    const oversized = incoming.find((file) => file.size > MAX_FILE_BYTES);
    if (oversized) {
      alertModal({
        title: "File too large",
        text: "Each image must be 2MB or smaller.",
      });
      return;
    }

    if (items.length + incoming.length > MAX_IMAGES) {
      alertModal({
        title: "Too many images",
        text: `Maximum ${MAX_IMAGES} images per post.`,
      });
      return;
    }

    const nextItems = incoming.map((file) => ({
      id: `${file.name}-${file.size}-${Date.now()}-${Math.random()}`,
      file,
      preview: URL.createObjectURL(file),
    }));

    setItems((prev) => [...prev, ...nextItems]);
  };

  const handleFileChange = (e) => {
    addFiles(e.target.files);
    e.target.value = "";
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    addFiles(e.dataTransfer.files);
  };

  const handleRemoveItem = (id) => {
    setItems((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target) URL.revokeObjectURL(target.preview);
      return prev.filter((item) => item.id !== id);
    });
  };

  const handleClearAll = () => {
    items.forEach((item) => URL.revokeObjectURL(item.preview));
    setItems([]);
  };

  const handlePost = async (values) => {
    if (items.length === 0) return;
    const ok = await createPost(
      values,
      items.map((item) => item.file),
    );
    if (ok) {
      handleClearAll();
      reset();
      navigate("/");
    }
  };

  const previews = items.map((item) => item.preview);

  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:items-start md:p-0">
      <Form
        methods={methods}
        onSubmit={handlePost}
        className="w-full max-w-4xl overflow-hidden bg-white dark:bg-[#181b21] minmd:rounded-lg minmd:border dark:border-gray-800 minmd:shadow-sm"
      >
        <header className="flex h-12 items-center justify-between border-b border-gray-200 dark:border-gray-800 px-4">
          <div className="w-20">
            {items.length > 0 && (
              <Button
                variant="icon"
                size="sm"
                aria-label="Clear photos"
                onClick={handleClearAll}
                className="text-gray-600 dark:text-gray-300 hover:text-red-500"
              >
                <BsTrash />
              </Button>
            )}
          </div>
          <h1 className="text-base font-semibold text-gray-900 dark:text-gray-100">
            Create new post
          </h1>
          <div className="flex w-20 justify-end">
            <Button
              type="submit"
              variant="ghost"
              size="sm"
              loading={isSubmitting}
              disabled={items.length === 0}
            >
              Share
            </Button>
          </div>
        </header>

        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/jpeg,image/jpg,image/png"
          className="hidden"
          onChange={handleFileChange}
        />

        <div className="grid grid-cols-1 minmd:grid-cols-12">
          <section className="flex flex-col justify-between bg-gray-50 dark:bg-[#14171d] minmd:col-span-7 minmd:border-e dark:border-gray-800">
            {previews.length > 0 ? (
              <>
                <div className="flex flex-1 items-center justify-center bg-black">
                  <CarouselImg images={previews} />
                </div>
                <div className="flex items-center gap-2 overflow-x-auto border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-[#181b21] p-3">
                  {items.map((item, idx) => (
                    <div
                      key={item.id}
                      className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg border minmd:h-16 minmd:w-16"
                    >
                      <img
                        src={item.preview}
                        alt={`Selected ${idx + 1}`}
                        width={80}
                        height={80}
                        className="h-full w-full object-cover"
                      />
                      <Button
                        variant="icon"
                        size="sm"
                        aria-label={`Remove image ${idx + 1}`}
                        onClick={() => handleRemoveItem(item.id)}
                        sx={{
                          position: "absolute",
                          top: 2,
                          right: 2,
                          width: 24,
                          height: 24,
                          "@media (max-width: 767px)": {
                            top: 0,
                            right: 0,
                            minWidth: 44,
                            minHeight: 44,
                            width: 44,
                            height: 44,
                            backgroundColor: "rgba(0, 0, 0, 0.55)",
                          },
                          p: 0,
                          fontSize: "0.875rem",
                          color: "#ffffff",
                          backgroundColor: "rgba(0, 0, 0, 0.7)",
                          "&:hover": { backgroundColor: "#000000" },
                        }}
                      >
                        <BsX />
                      </Button>
                    </div>
                  ))}
                  {items.length < MAX_IMAGES && (
                    <Button
                      variant="outline"
                      size="sm"
                      aria-label="Add more photos"
                      onClick={openFilePicker}
                      sx={{
                        width: 56,
                        height: 56,
                        minWidth: 56,
                        p: 0,
                        flexShrink: 0,
                      }}
                    >
                      <BsPlusLg />
                    </Button>
                  )}
                </div>
              </>
            ) : (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`flex min-h-[360px] flex-col items-center justify-center gap-4 p-8 text-center transition-colors md:min-h-[280px] ${
                  isDragging
                    ? "bg-blue-50 dark:bg-blue-950/30 ring-2 ring-inset ring-blue-400"
                    : "bg-gray-50 dark:bg-[#14171d]"
                }`}
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-200/80 dark:bg-gray-800 text-3xl text-gray-700 dark:text-gray-200">
                  <BsImages />
                </div>
                <div className="space-y-1">
                  <p className="text-base font-medium text-gray-800 dark:text-gray-100">
                    Drag photos here
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Up to {MAX_IMAGES} photos · JPG/PNG · max 2MB each
                  </p>
                </div>
                <Button variant="primary" size="sm" onClick={openFilePicker}>
                  Select from computer
                </Button>
              </div>
            )}
          </section>

          <section className="flex flex-col justify-between p-4 minmd:col-span-5">
            <div>
              <div className="mb-3 flex items-center gap-2.5">
                <Avatar
                  src={user?.user_photo}
                  size="sm"
                  alt={displayNick || "profile"}
                />
                <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                  {displayNick}
                </span>
              </div>

              <FormInput
                as="textarea"
                name="post_captions"
                id="captions"
                placeholder="Write a caption..."
                rows={6}
                maxLength={MAX_CAPTION_LENGTH}
                className="resize-none rounded-lg border-0 p-1 text-sm text-gray-800 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:border-0"
              />
            </div>

            <div className="mt-4 space-y-3 border-t border-gray-200 dark:border-gray-800 pt-3">
              <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400">
                <span>
                  {items.length} / {MAX_IMAGES} photos
                </span>
                <span>
                  {captionValue.length.toLocaleString()} /{" "}
                  {MAX_CAPTION_LENGTH.toLocaleString()}
                </span>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="md"
                fullWidth
                loading={isSubmitting}
                disabled={items.length === 0}
                className="minmd:!hidden"
              >
                Share post
              </Button>
            </div>
          </section>
        </div>
      </Form>
    </div>
  );
};

export default Index;

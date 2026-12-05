import React, { useEffect, useRef, useState } from "react";
import {
  FaArrowLeft,
  FaCamera,
  FaDesktop,
  FaMoon,
  FaRightFromBracket,
  FaSun,
} from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { TextField } from "@mui/material";
import { getUserId, setStorage } from "../../config/storage";
import { useTheme } from "../../config/theme";
import { useUser } from "../../config/redux/hooks";
import {
  getUser,
  logoutUser,
  updateUser,
} from "../../config/redux/actions/userAction";
import Avatar from "../../components/Avatar/Avatar";
import Button from "../../components/Button/Button";
import Form from "../../components/Form/Form";
import { alertModal, confirmModal } from "../../components/Modal/AlertModal";
import { validateImageFile } from "../../utils/imageValidation";
import {
  DISPLAY_NAME_RULES,
  USERNAME_RULES,
} from "../../utils/validationRules";

const MAX_BIO_LENGTH = 150;

const Index = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const userId = getUserId();
  const { data: user, isLoading: userLoading } = useUser();
  const { preference, systemTheme, setPreference } = useTheme();

  const fileInputRef = useRef(null);
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const methods = useForm({
    defaultValues: {
      username: "",
      display_name: "",
      bio: "",
    },
    mode: "onTouched",
  });

  const {
    register,
    reset,
    watch,
    formState: { errors, isSubmitting, isDirty },
  } = methods;

  const bioValue = watch("bio") || "";

  useEffect(() => {
    if (user?.username || user?.display_name || user?.bio) {
      reset({
        username: user.username || "",
        display_name: user.display_name || "",
        bio: user.bio || "",
      });
    }
  }, [user, reset]);

  useEffect(() => {
    return () => {
      if (photoPreview) {
        URL.revokeObjectURL(photoPreview);
      }
    };
  }, [photoPreview]);

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    const validation = validateImageFile(file, "Profile photo");
    if (!validation.ok) {
      alertModal({
        title: validation.title,
        text: validation.text,
      });
      return;
    }

    if (photoPreview) {
      URL.revokeObjectURL(photoPreview);
    }
    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const handleClearPhoto = () => {
    if (photoPreview) {
      URL.revokeObjectURL(photoPreview);
    }
    setPhotoFile(null);
    setPhotoPreview("");
  };

  const handleDiscard = () => {
    handleClearPhoto();
    reset({
      username: user?.username || "",
      display_name: user?.display_name || "",
      bio: user?.bio || "",
    });
  };

  const handleSaveProfile = async (values) => {
    if (!userId) return;
    const updated = await updateUser(userId, values, photoFile);
    if (updated) {
      handleClearPhoto();
      reset({
        username: updated.username || "",
        display_name: updated.display_name || "",
        bio: updated.bio || "",
      });
      if (updated) {
        setStorage(updated);
      }
      dispatch(getUser());
    }
  };

  const handleLogout = async () => {
    if (isLoggingOut) return;
    const confirmed = await confirmModal({
      title: "Log out?",
      text: "You will need to sign in again to access your account.",
      confirmText: "Log out",
    });
    if (!confirmed) return;

    setIsLoggingOut(true);
    try {
      await logoutUser();
      navigate("/login", { replace: true });
    } finally {
      setIsLoggingOut(false);
    }
  };

  const hasChanges = isDirty || Boolean(photoFile);
  const themeOptions = [
    {
      value: "system",
      label: `System (${systemTheme})`,
      icon: <FaDesktop />,
    },
    { value: "light", label: "Light", icon: <FaSun /> },
    { value: "dark", label: "Dark", icon: <FaMoon /> },
  ];

  return (
    <div className="flex min-h-svh w-full justify-center px-4 py-8 md:px-0 md:py-0">
      <div className="w-full max-w-2xl">
        <header className="sticky top-0 z-40 flex h-12 items-center justify-between border-b border-gray-200 bg-white px-2 dark:border-gray-800 dark:bg-[#14171d] minmd:hidden">
          <Button
            variant="icon"
            aria-label="Back"
            onClick={() => navigate(-1)}
          >
            <FaArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-base font-semibold text-gray-900 dark:text-gray-100">
            Edit profile
          </h1>
          <div className="w-9" />
        </header>

        <div className="mb-6 hidden minmd:block">
          <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            Edit profile
          </h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Update your profile photo, name, bio, and appearance.
          </p>
        </div>

        <div className="space-y-6 md:p-4">
          <section className="flex flex-wrap items-center justify-between gap-4 rounded-lg bg-gray-100 p-5 md:p-4 dark:bg-[#181b21]">
            <div className="flex min-w-0 items-center gap-4">
              <Avatar
                src={photoPreview || user?.avatar_url}
                size={64}
                alt={user?.username || "profile"}
              />
              <div className="min-w-0">
                {userLoading && !user?.username ? (
                  <div
                    role="status"
                    aria-label="Loading profile"
                    className="animate-pulse space-y-2"
                  >
                    <div className="h-4 w-28 rounded bg-gray-300 dark:bg-gray-700" />
                    <div className="h-3.5 w-40 rounded bg-gray-300 dark:bg-gray-700" />
                  </div>
                ) : (
                  <>
                    <p className="truncate text-base font-semibold text-gray-900 dark:text-gray-100">
                      {user?.username || "Account"}
                    </p>
                    <p className="truncate text-sm text-gray-600 dark:text-gray-400">
                      {user?.display_name || user?.email || ""}
                    </p>
                  </>
                )}
                {photoFile && (
                  <p className="mt-0.5 text-xs font-medium text-blue-600 dark:text-blue-400">
                    New photo ready to save
                  </p>
                )}
              </div>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/jpg,image/png"
              className="hidden"
              onChange={handlePhotoChange}
            />

            <div className="flex items-center gap-2">
              {photoFile && (
                <Button variant="ghost" size="sm" onClick={handleClearPhoto}>
                  Cancel
                </Button>
              )}
              <Button
                variant="primary"
                size="sm"
                leftIcon={<FaCamera />}
                onClick={() => fileInputRef.current?.click()}
              >
                Change photo
              </Button>
            </div>
          </section>

          <Form
            methods={methods}
            onSubmit={handleSaveProfile}
            className="space-y-5 rounded-lg border border-gray-200 bg-white p-5 md:p-4 dark:border-gray-800 dark:bg-[#181b21]"
          >
            <div className="space-y-4">
              <TextField
                id="setting-username"
                label="Username"
                fullWidth
                size="small"
                InputLabelProps={{ shrink: true }}
                error={Boolean(errors.username)}
                helperText={errors.username?.message}
                {...register("username", USERNAME_RULES)}
              />

              <TextField
                id="setting-fullname"
                label="Fullname"
                fullWidth
                size="small"
                InputLabelProps={{ shrink: true }}
                error={Boolean(errors.display_name)}
                helperText={errors.display_name?.message}
                {...register("display_name", DISPLAY_NAME_RULES)}
              />

              {user?.email && (
                <TextField
                  id="setting-email"
                  label="Email"
                  value={user.email}
                  fullWidth
                  size="small"
                  disabled
                  InputLabelProps={{ shrink: true }}
                />
              )}

              <div>
                <TextField
                  id="setting-bio"
                  label="Bio"
                  fullWidth
                  multiline
                  rows={4}
                  size="small"
                  inputProps={{ maxLength: MAX_BIO_LENGTH }}
                  InputLabelProps={{ shrink: true }}
                  {...register("bio")}
                />
                <p className="mt-1 text-right text-xs text-gray-600 dark:text-gray-400">
                  {bioValue.length} / {MAX_BIO_LENGTH}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-gray-200 pt-4 dark:border-gray-800">
              {hasChanges && (
                <Button variant="secondary" size="md" onClick={handleDiscard}>
                  Discard
                </Button>
              )}
              <Button
                type="submit"
                variant="primary"
                size="md"
                loading={isSubmitting}
                disabled={!hasChanges}
              >
                Save changes
              </Button>
            </div>
          </Form>

          <section className="space-y-3 rounded-lg border border-gray-200 bg-white p-5 md:p-4 dark:border-gray-800 dark:bg-[#181b21]">
            <div>
              <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                Appearance
              </h2>
              <p className="mt-0.5 text-xs text-gray-600 dark:text-gray-400">
                Choose how Fungram looks on this device.
              </p>
            </div>
            <div
              role="group"
              aria-label="Color theme"
              className="flex flex-wrap gap-2"
            >
              {themeOptions.map((opt) => (
                <Button
                  key={opt.value}
                  variant={preference === opt.value ? "primary" : "outline"}
                  size="sm"
                  leftIcon={opt.icon}
                  aria-pressed={preference === opt.value}
                  onClick={() => setPreference(opt.value)}
                >
                  {opt.label}
                </Button>
              ))}
            </div>
          </section>

          <section className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-red-200 bg-white p-5 md:p-4 dark:border-red-900/50 dark:bg-[#181b21]">
            <div>
              <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                Account session
              </h2>
              <p className="mt-0.5 text-xs text-gray-600 dark:text-gray-400">
                Sign out of your account on this device.
              </p>
            </div>
            <Button
              variant="danger"
              size="sm"
              leftIcon={<FaRightFromBracket />}
              loading={isLoggingOut}
              onClick={handleLogout}
            >
              Log out
            </Button>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Index;

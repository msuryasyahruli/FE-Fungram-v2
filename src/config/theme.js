import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "color-scheme";
const THEME_EVENT = "themechange";

const getStoredPreference = () => {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === "light" || val === "dark" ? val : "system";
  } catch {
    return "system";
  }
};

const getSystemTheme = () => {
  if (typeof window === "undefined" || !window.matchMedia) return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

export const applyThemePreference = (preference) => {
  const valid = preference === "light" || preference === "dark" ? preference : "system";
  const systemTheme = getSystemTheme();
  const resolved = valid === "system" ? systemTheme : valid;

  if (typeof document !== "undefined") {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute("content", valid === "system" ? "light dark" : valid);
    }
    document.documentElement.classList.toggle("dark", resolved === "dark");
  }

  return { preference: valid, resolvedTheme: resolved, systemTheme };
};

export const setThemePreference = (preference) => {
  const valid = preference === "light" || preference === "dark" ? preference : "system";
  try {
    if (valid === "system") {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      localStorage.setItem(STORAGE_KEY, valid);
    }
  } catch {
    // storage blocked; still apply in-memory theme
  }
  const state = applyThemePreference(valid);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(THEME_EVENT));
  }
  return state;
};

export const useTheme = () => {
  const [state, setState] = useState(() =>
    applyThemePreference(getStoredPreference()),
  );

  useEffect(() => {
    const sync = () => {
      setState(applyThemePreference(getStoredPreference()));
    };

    const mql = window.matchMedia?.("(prefers-color-scheme: dark)");
    mql?.addEventListener?.("change", sync);
    window.addEventListener("storage", sync);
    window.addEventListener(THEME_EVENT, sync);

    return () => {
      mql?.removeEventListener?.("change", sync);
      window.removeEventListener("storage", sync);
      window.removeEventListener(THEME_EVENT, sync);
    };
  }, []);

  const setPreference = useCallback((next) => {
    setState(setThemePreference(next));
  }, []);

  return {
    ...state,
    setPreference,
  };
};

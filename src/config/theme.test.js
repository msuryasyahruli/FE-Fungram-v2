import { beforeEach, describe, expect, it } from "vitest";
import { applyThemePreference, setThemePreference } from "./theme";

describe("theme config", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove("dark");
    document.head.innerHTML = '<meta name="color-scheme" content="light dark" />';
  });

  it("applies dark preference and persists to localStorage", () => {
    const state = setThemePreference("dark");

    expect(state.preference).toBe("dark");
    expect(state.resolvedTheme).toBe("dark");
    expect(localStorage.getItem("color-scheme")).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(
      document.querySelector('meta[name="color-scheme"]').getAttribute("content"),
    ).toBe("dark");
  });

  it("applies light preference and removes dark class", () => {
    setThemePreference("dark");
    const state = setThemePreference("light");

    expect(state.preference).toBe("light");
    expect(state.resolvedTheme).toBe("light");
    expect(localStorage.getItem("color-scheme")).toBe("light");
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(
      document.querySelector('meta[name="color-scheme"]').getAttribute("content"),
    ).toBe("light");
  });

  it("reverts to system preference by removing stored override", () => {
    setThemePreference("dark");
    const state = setThemePreference("system");

    expect(state.preference).toBe("system");
    expect(localStorage.getItem("color-scheme")).toBeNull();
    expect(
      document.querySelector('meta[name="color-scheme"]').getAttribute("content"),
    ).toBe("light dark");
  });

  it("falls back to system for invalid preference values", () => {
    const state = applyThemePreference("sepia");
    expect(state.preference).toBe("system");
  });
});

import { useSyncExternalStore } from "react";

function currentTheme() {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function subscribe(onChange: () => void) {
  window.addEventListener("themechange", onChange);
  return () => window.removeEventListener("themechange", onChange);
}

export function useTheme() {
  return useSyncExternalStore(subscribe, currentTheme, () => "dark" as const);
}

export function toggleTheme() {
  const theme = currentTheme() === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  window.dispatchEvent(new Event("themechange"));
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Keep the selected theme for this page when storage is unavailable.
  }
}

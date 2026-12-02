import { useEffect, useState } from "react";
export type Theme = "light" | "dark";
export default function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem("typnivo-theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch { /* Use system preference when storage is unavailable. */ }
    return typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
    try { localStorage.setItem("typnivo-theme", theme); } catch { /* Ignore storage restrictions. */ }
  }, [theme]);
  return { theme, toggleTheme: () => setTheme((current) => current === "dark" ? "light" : "dark") };
}

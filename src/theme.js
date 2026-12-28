import { useEffect, useState } from "react";

const colors = { dark: "#0a0f1f", light: "#f5f7fc" };

export const useTheme = () => {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = colors[theme];
  }, [theme]);

  // Only a choice made by the visitor is saved, so everyone else keeps following their device.
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage is blocked: the choice lasts for this visit only.
    }
  };

  return [theme, toggle];
};

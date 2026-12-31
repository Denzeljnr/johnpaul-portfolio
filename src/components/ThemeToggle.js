"use client";
import { useTheme } from "next-themes";

// Both labels are rendered and CSS picks one, so nothing flickers on load.
export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="min-h-11 rounded-md border border-line bg-surface px-2 sm:px-3"
    >
      <span className="dark:hidden">Dark<span className="sr-only"> theme</span></span>
      <span className="hidden dark:inline">Light<span className="sr-only"> theme</span></span>
    </button>
  );
}

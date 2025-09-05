"use client";

import { useEffect, useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [enabled, setEnabled] = useState(false);

  // Run only after client mounts (to avoid SSR mismatch)
  useEffect(() => {
    setMounted(true);

    // Get theme from localStorage or system preference
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    const isDark = stored ? stored === "dark" : prefersDark;
    setEnabled(isDark);

    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  if (!mounted) return null; // avoid SSR hydration errors

  return (
    <div className="flex items-center gap-2">
      <Switch
        id="theme"
        checked={enabled}
        onCheckedChange={(v) => {
          setEnabled(v);

          if (v) {
            localStorage.setItem("theme", "dark");
            document.documentElement.classList.add("dark");
          } else {
            localStorage.setItem("theme", "light");
            document.documentElement.classList.remove("dark");
          }
        }}
      />
      <Label htmlFor="theme">{enabled ? "Dark" : "Light"}</Label>
    </div>
  );
}

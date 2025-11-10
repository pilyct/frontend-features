"use client";

import { useState, useEffect } from "react";
import { Moon, Sun, Shell } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";
import { SwitchEdited } from "./ui/switch-edited";

// --- shared class constants for consistent styling ---
const panelClass = "flex flex-col items-center w-full rounded border p-2";
const iconButtonWrapperClass = "relative";
const iconBase = "h-[1.2rem] w-[1.2rem] transition-all duration-200 ease-out";
const iconOverlay =
  "absolute h-[1.2rem] w-[1.2rem] transition-all duration-200 ease-out";

// --- theme-specific icon visibility rules (3 state) ---
const sunClass = `${iconBase} scale-100 rotate-0 dark:scale-0 random:scale-0`;
const moonClass = `${iconOverlay} scale-0 rotate-90 dark:scale-100 dark:rotate-0 random:scale-0`;
const shellClass = `${iconOverlay} scale-0 rotate-90 random:scale-100 random:rotate-0`;

//  --- 2 state icons (for Simple button + Simple dropdown) ---
const sunSimple = `${iconBase} scale-100 rotate-0 dark:scale-0`;
const moonSimple = `${iconOverlay} scale-0 rotate-90 dark:scale-100 dark:rotate-0`;

export function ThemeToggleList() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Avoid hydration mismatches:
  // until mounted, we don't know the real theme, so don't render theme-dependent UI.
  if (!mounted) {
    return null; // or a minimal placeholder if you prefer
  }

  // Normalise to a simple boolean for all toggles
  const isDark = resolvedTheme === "dark";

  // Helpers: flip between light, dark, and random
  // --- only 2 options
  // const toggleTheme = () => setTheme(isDark ? "light" : "dark");
  // --- only 3 options
  const toggleTheme = () => {
    if (resolvedTheme === "light") setTheme("dark");
    else if (resolvedTheme === "dark") setTheme("random");
    else setTheme("light");
  };

  return (
    <div className="flex flex-col items-center gap-4 w-72">
      {/* ------- SIMPLE BUTTON ------- */}
      <div className={panelClass}>
        <h3 className="font-semibold pb-1">Simple Button</h3>

        <Button
          variant="outline"
          size="icon"
          onClick={toggleTheme}
          className={iconButtonWrapperClass}
          aria-pressed={isDark}
        >
          <Sun className={sunClass} />
          <Moon className={moonClass} />
          <Shell className={shellClass} />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </div>

      {/* ------- DROPDOWN MENU ------- */}
      <div className={panelClass}>
        <h3 className="font-semibold pb-1">Dropdown Menu</h3>
        <div className="flex items-center justify-center text-xs gap-3">
          {/* SIMPLE DROPDOWN MENU */}
          <div className="flex flex-col items-center">
            <div className="flex flex-col items-center pb-2">
              <h5>Simple</h5>
              <p>(2 options)</p>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className={iconButtonWrapperClass}
                >
                  <Sun className={sunSimple} />
                  <Moon className={moonSimple} />
                  <span className="sr-only">Toggle theme</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setTheme("light")}>
                  Light
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("dark")}>
                  Dark
                </DropdownMenuItem>
                {/* uncomment if supporting system:
                <DropdownMenuItem onClick={() => setTheme("system")}>
                  System
                </DropdownMenuItem>
                */}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* CUSTOM DROPDOWN MENU */}
          <div className="flex flex-col items-center">
            <div className="flex flex-col items-center pb-2">
              <h5>Custom</h5>
              <p>(3 options)</p>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className={iconButtonWrapperClass}
                >
                  <Sun className={sunClass} />
                  <Moon className={moonClass} />
                  <Shell className={shellClass} />
                  <span className="sr-only">Toggle theme</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setTheme("light")}>
                  Light
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("dark")}>
                  Dark
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("random")}>
                  Random
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* ------- SWITCH (SHADCN) ------- */}
      <div className={panelClass}>
        <h3 className="font-semibold pb-2">Switch (Shadcn)</h3>

        <div className="flex items-center space-x-3">
          <Sun className="size-4" />
          <Switch
            // switch is "on" when we are in dark mode
            checked={isDark}
            // onCheckedChange gives a boolean; map it to theme
            onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
            aria-label="Toggle theme"
          />
          <Moon className="size-4" />
        </div>
      </div>

      {/* ------- SWITCH EDITED (CUSTOM) ------- */}
      <div className={panelClass}>
        <h3 className="font-semibold pb-2">Edited Switch (Custom Shadcn)</h3>
        <SwitchEdited
          // same binding: controlled by current theme
          checked={isDark}
          onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
          aria-label="Toggle theme"
        />
      </div>
    </div>
  );
}

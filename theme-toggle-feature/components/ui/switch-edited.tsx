"use client";

import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { Sun, Moon } from "lucide-react";

import { cn } from "@/lib/utils";
// Utility function (commonly short for "class names") that merges conditional Tailwind classes neatly.

/**
 * A themed toggle switch component that shows a Sun icon when "off" (unchecked)
 * and a Moon icon when "on" (checked). Built using Radix UI's Switch primitive.
 */
function SwitchEdited({
  className,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    // The outer switch container (the track)
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        // Base layout and sizing
        "peer inline-flex h-[1.65rem] w-[55px] shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none cursor-pointer",
        // Focus ring and disabled styles
        "focus-visible:ring-[6px] focus-visible:ring-ring/50 focus-visible:border-ring disabled:opacity-50",
        // Background color depends on whether the switch is checked
        "data-[state=checked]:bg-primary data-[state=unchecked]:bg-input dark:data-[state=unchecked]:bg-input/80",
        className
      )}
      {...props} // Pass through any extra props (e.g., onCheckedChange)
    >
      {/* The circular thumb that slides left ↔ right */}
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          // Flex container for centering icons inside
          "group relative flex items-center justify-center size-6 rounded-full bg-background ring-0 transition-transform",
          // Dark mode variations for thumb background
          "dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground",
          // Move thumb to the right when checked
          "data-[state=unchecked]:translate-x-0 data-[state=checked]:translate-x-[calc(120%)]"
        )}
      >
        {/* === SUN ICON === */}
        <Sun
          className={cn(
            // Base size and smooth animation
            "size-[16px] transition-all",
            // Visible only when switch is unchecked
            "group-data-[state=unchecked]:opacity-100 group-data-[state=unchecked]:translate-x-[6px]",
            // Fades out when checked
            "group-data-[state=checked]:opacity-0 group-data-[state=checked]:translate-x-0"
          )}
        />

        {/* === MOON ICON === */}
        <Moon
          className={cn(
            // Same base size, but with dark-mode aware color
            "size-[14px] transition-all dark:text-foreground",
            // Hidden by default (unchecked)
            "group-data-[state=unchecked]:opacity-0 group-data-[state=unchecked]:translate-x-0",
            // Fades in when checked and shifts slightly for visual balance
            "group-data-[state=checked]:opacity-100 group-data-[state=checked]:translate-x-[-5.5px]"
          )}
        />
      </SwitchPrimitive.Thumb>
    </SwitchPrimitive.Root>
  );
}

export { SwitchEdited };

"use client";

import { ProgressProvider } from "@bprogress/next/app";
// import { Provider as JotaiProvider } from "jotai"
import { ThemeProvider } from "next-themes";
import { HotkeysProvider } from "react-hotkeys-hook";

import { Toaster } from "@/components/ui/sonner";
// import { TooltipProvider as RadixTooltipProvider } from "@/components/ui/tooltip"
// import { TooltipProvider as BaseTooltipProvider } from "@/components/base/ui/tooltip"
import { KeyboardShortcuts } from "@/components/keyboard-shortcuts";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    // <JotaiProvider>
    <HotkeysProvider>
      <ThemeProvider
        enableSystem
        disableTransitionOnChange
        enableColorScheme
        storageKey="theme"
        defaultTheme="system"
        attribute="class"
      >
        <ProgressProvider
          color="var(--foreground)"
          height="2px"
          delay={500}
          options={{ showSpinner: false }}
        >
          {children}

          <KeyboardShortcuts />
        </ProgressProvider>

        <Toaster position="top-center" />
      </ThemeProvider>
    </HotkeysProvider>
    // </JotaiProvider>
  );
}

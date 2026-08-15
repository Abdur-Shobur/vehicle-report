import type { ThemeColor } from "@/types/crm";

export const themeColorPresets: Record<
  ThemeColor,
  { light: Record<string, string>; dark: Record<string, string> }
> = {
  neutral: {
    light: {
      primary: "oklch(0.205 0 0)",
      "primary-foreground": "oklch(0.985 0 0)",
      ring: "oklch(0.708 0 0)",
    },
    dark: {
      primary: "oklch(0.922 0 0)",
      "primary-foreground": "oklch(0.205 0 0)",
      ring: "oklch(0.556 0 0)",
    },
  },
  blue: {
    light: {
      primary: "oklch(0.488 0.243 264.376)",
      "primary-foreground": "oklch(0.985 0 0)",
      ring: "oklch(0.488 0.243 264.376)",
    },
    dark: {
      primary: "oklch(0.623 0.214 259.815)",
      "primary-foreground": "oklch(0.985 0 0)",
      ring: "oklch(0.623 0.214 259.815)",
    },
  },
  green: {
    light: {
      primary: "oklch(0.527 0.154 150.069)",
      "primary-foreground": "oklch(0.985 0 0)",
      ring: "oklch(0.527 0.154 150.069)",
    },
    dark: {
      primary: "oklch(0.696 0.17 162.48)",
      "primary-foreground": "oklch(0.145 0 0)",
      ring: "oklch(0.696 0.17 162.48)",
    },
  },
  orange: {
    light: {
      primary: "oklch(0.646 0.222 41.116)",
      "primary-foreground": "oklch(0.985 0 0)",
      ring: "oklch(0.646 0.222 41.116)",
    },
    dark: {
      primary: "oklch(0.705 0.213 47.604)",
      "primary-foreground": "oklch(0.145 0 0)",
      ring: "oklch(0.705 0.213 47.604)",
    },
  },
  violet: {
    light: {
      primary: "oklch(0.541 0.281 293.009)",
      "primary-foreground": "oklch(0.985 0 0)",
      ring: "oklch(0.541 0.281 293.009)",
    },
    dark: {
      primary: "oklch(0.627 0.265 303.9)",
      "primary-foreground": "oklch(0.985 0 0)",
      ring: "oklch(0.627 0.265 303.9)",
    },
  },
  rose: {
    light: {
      primary: "oklch(0.577 0.245 27.325)",
      "primary-foreground": "oklch(0.985 0 0)",
      ring: "oklch(0.577 0.245 27.325)",
    },
    dark: {
      primary: "oklch(0.645 0.246 16.439)",
      "primary-foreground": "oklch(0.985 0 0)",
      ring: "oklch(0.645 0.246 16.439)",
    },
  },
};

export const radiusValues: Record<string, string> = {
  none: "0rem",
  sm: "0.375rem",
  md: "0.625rem",
  lg: "0.875rem",
  xl: "1.125rem",
};

export { fontClasses, fontSansVariables, themeFontOptions } from "@/lib/theme-fonts";

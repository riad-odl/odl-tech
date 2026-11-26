/**
 * ODL Tech - Single Source of Truth for Brand & Theme Tokens
 * Colors here mirror the CSS custom properties in app/globals.css (@theme).
 */
export const themeConfig = {
  brandName: process.env.NEXT_PUBLIC_SITE_NAME || "ODL Tech",
  colors: {
    primary: "#0F4C81",
    primaryForeground: "#FFFFFF",
    secondary: "#0F172A",
    secondaryForeground: "#F8FAFC",
    accent: "#F97316",
    accentForeground: "#FFFFFF",
    surface: "#F8FAFC",
    surfaceElevated: "#FFFFFF",
    muted: "#F1F5F9",
    mutedForeground: "#64748B",
    border: "#E2E8F0",
    success: "#16A34A",
    warning: "#D97706",
    danger: "#DC2626",
  },
} as const;

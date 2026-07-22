/**
 * AI Skincare Doctor
 * Design System v1.0
 *
 * Color Tokens
 *
 * These are the ONLY colors that should be used
 * throughout the application.
 */

export const colors = {
  primary: {
    50: "#EFF6FF",
    100: "#DBEAFE",
    200: "#BFDBFE",
    300: "#93C5FD",
    400: "#60A5FA",
    500: "#3B82F6",
    600: "#2563EB",
    700: "#1D4ED8",
    800: "#1E40AF",
    900: "#1E3A8A",
  },

  secondary: {
    500: "#8B5CF6",
    600: "#7C3AED",
    700: "#6D28D9",
  },

  success: {
    500: "#22C55E",
    600: "#16A34A",
    700: "#15803D",
  },

  warning: {
    500: "#F59E0B",
    600: "#D97706",
  },

  error: {
    500: "#EF4444",
    600: "#DC2626",
  },

  neutral: {
    50: "#F8FAFC",
    100: "#F1F5F9",
    200: "#E2E8F0",
    300: "#CBD5E1",
    400: "#94A3B8",
    500: "#64748B",
    600: "#475569",
    700: "#334155",
    800: "#1E293B",
    900: "#0F172A",
    950: "#020617",
  },

  background: {
    primary: "#020617",
    secondary: "#0F172A",
    tertiary: "#1E293B",
  },

  surface: {
    primary: "#0F172A",
    secondary: "#1E293B",
    elevated: "#334155",
  },

  text: {
    primary: "#F8FAFC",
    secondary: "#CBD5E1",
    tertiary: "#94A3B8",
    disabled: "#64748B",
  },

  border: {
    subtle: "#1E293B",
    default: "#334155",
    strong: "#475569",
  },
} as const;

export type Colors = typeof colors;
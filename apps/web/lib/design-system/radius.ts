/**
 * AI Skincare Doctor
 * Design System v1.0
 *
 * Border Radius Tokens
 *
 * Consistent corner radii used throughout
 * the application.
 */

export const radius = {
  none: "0",
  xs: "0.125rem",   // 2px
  sm: "0.25rem",    // 4px
  md: "0.5rem",     // 8px
  lg: "0.75rem",    // 12px
  xl: "1rem",       // 16px
  "2xl": "1.5rem",  // 24px
  full: "9999px",
} as const;

export type Radius = typeof radius;
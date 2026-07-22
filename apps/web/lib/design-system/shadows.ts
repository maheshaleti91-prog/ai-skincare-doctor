/**
 * AI Skincare Doctor
 * Design System v1.0
 *
 * Shadow Tokens
 *
 * Semantic elevation system for the application.
 */

export const shadows = {
  none: "none",

  card:
    "0 1px 2px rgba(15, 23, 42, 0.08), 0 2px 8px rgba(15, 23, 42, 0.06)",

  cardHover:
    "0 6px 18px rgba(15, 23, 42, 0.12), 0 3px 10px rgba(15, 23, 42, 0.08)",

  dropdown:
    "0 10px 30px rgba(2, 6, 23, 0.18)",

  modal:
    "0 24px 60px rgba(2, 6, 23, 0.28)",

  focus:
    "0 0 0 4px rgba(59, 130, 246, 0.25)",
} as const;

export type Shadows = typeof shadows;
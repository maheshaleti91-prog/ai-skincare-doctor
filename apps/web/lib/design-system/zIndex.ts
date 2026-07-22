/**
 * AI Skincare Doctor
 * Design System v1.0
 *
 * Z-Index Tokens
 *
 * Defines the application's layering system.
 * Components should use these tokens instead of
 * hard-coded z-index values.
 */

export const zIndex = {
  hide: -1,
  base: 0,
  content: 10,
  sticky: 100,
  dropdown: 1000,
  overlay: 1100,
  drawer: 1200,
  modal: 1300,
  popover: 1400,
  tooltip: 1500,
  toast: 1600,
} as const;

export type ZIndex = typeof zIndex;
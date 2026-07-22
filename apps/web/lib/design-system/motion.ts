/**
 * AI Skincare Doctor
 * Design System v1.0
 *
 * Motion Tokens
 *
 * Defines consistent animation durations and easing curves.
 * Motion should explain change, not decorate the interface.
 */

export const motion = {
  duration: {
    instant: "0ms",
    fast: "120ms",
    normal: "200ms",
    slow: "320ms",
    slower: "500ms",
  },

  easing: {
    standard: "cubic-bezier(0.2, 0, 0, 1)",
    enter: "cubic-bezier(0, 0, 0.2, 1)",
    exit: "cubic-bezier(0.4, 0, 1, 1)",
    emphasized: "cubic-bezier(0.2, 0, 0, 1.2)",
  },

  transition: {
    fast: "120ms cubic-bezier(0.2, 0, 0, 1)",
    standard: "200ms cubic-bezier(0.2, 0, 0, 1)",
    slow: "320ms cubic-bezier(0.2, 0, 0, 1)",
  },
} as const;

export type Motion = typeof motion;
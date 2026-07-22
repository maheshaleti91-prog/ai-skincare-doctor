import { breakpoints } from "./breakpoints";
import { colors } from "./colors";
import { motion } from "./motion";
import { radius } from "./radius";
import { shadows } from "./shadows";
import { spacing } from "./spacing";
import { typography } from "./typography";
import { zIndex } from "./zIndex";

/**
 * AI Skincare Doctor
 * Design System Theme
 *
 * Central export for all design tokens.
 */

export const theme = {
  colors,
  spacing,
  typography,
  radius,
  shadows,
  motion,
  breakpoints,
  zIndex,
} as const;

export type Theme = typeof theme;

export default theme;
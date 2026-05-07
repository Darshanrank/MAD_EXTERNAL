/**
 * Spacing system (8px base unit)
 */

export const spacing = {
  xs: 4,      // Extra small
  sm: 8,      // Small
  md: 12,     // Medium
  lg: 16,     // Large
  xl: 20,     // Extra large
  xxl: 24,    // 2x Large
  xxxl: 32,   // 3x Large
};

// Shorthand for common spacing combinations
export const paddingPresets = {
  none: 0,
  compact: spacing.sm,
  default: spacing.md,
  comfortable: spacing.lg,
  spacious: spacing.xxl,
};

export const marginPresets = {
  none: 0,
  compact: spacing.sm,
  default: spacing.md,
  comfortable: spacing.lg,
  spacious: spacing.xxl,
};

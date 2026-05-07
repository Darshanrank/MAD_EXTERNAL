/**
 * Unified theme object
 * Single source of truth for all design tokens
 */

import { colors } from './colors';
import { spacing } from './spacing';
import { typography } from './typography';
import { shadows, borderRadius } from './shadows';

export const theme = {
  colors,
  spacing,
  typography,
  shadows,
  borderRadius,

  // Common mixins
  mixins: {
    flexCenter: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    flexBetween: {
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    flexColumn: {
      flexDirection: 'column',
    },
  },
};

export default theme;

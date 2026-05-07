/**
 * Centralized color palette
 * Organized by semantic purpose for consistency
 */

export const colors = {
  // Primary brand colors
  primary: '#5B4BA8',
  primaryLight: '#8B7AB8',
  primaryDark: '#3D2E7A',

  // Secondary accent colors
  secondary: '#FF6B6B',
  secondaryLight: '#FFB3B3',
  secondaryDark: '#E63946',

  // Status colors
  success: '#2ECC71',
  successLight: '#D5F4E6',
  warning: '#F39C12',
  warningLight: '#FEF5E7',
  danger: '#E74C3C',
  dangerLight: '#FADBD8',
  info: '#3498DB',
  infoLight: '#D6EAF8',

  // Application status specific
  statusApplied: '#3498DB',
  statusShortlisted: '#F39C12',
  statusInterviewScheduled: '#9B59B6',
  statusSelected: '#2ECC71',
  statusRejected: '#E74C3C',

  // Neutral palette
  white: '#FFFFFF',
  black: '#000000',
  gray50: '#F9F9F9',
  gray100: '#F5F5F5',
  gray200: '#EEEEEE',
  gray300: '#E0E0E0',
  gray400: '#BDBDBD',
  gray500: '#9E9E9E',
  gray600: '#757575',
  gray700: '#616161',
  gray800: '#424242',
  gray900: '#212121',

  // Semantic colors
  text: '#212121',
  textSecondary: '#757575',
  textTertiary: '#BDBDBD',
  background: '#FFFFFF',
  surface: '#F9F9F9',
  border: '#E0E0E0',
  divider: '#EEEEEE',
  disabled: '#E0E0E0',
  disabledText: '#BDBDBD',

  // Overlay
  overlay: 'rgba(0, 0, 0, 0.5)',
  overlayLight: 'rgba(0, 0, 0, 0.2)',
};

export const getStatusColor = (status) => {
  const statusColorMap = {
    'Applied': colors.statusApplied,
    'Shortlisted': colors.statusShortlisted,
    'Interview Scheduled': colors.statusInterviewScheduled,
    'Selected': colors.statusSelected,
    'Rejected': colors.statusRejected,
  };
  return statusColorMap[status] || colors.gray500;
};

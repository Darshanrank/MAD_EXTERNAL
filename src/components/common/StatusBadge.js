/**
 * Status Badge Component
 * Displays application status with appropriate styling
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../../theme/theme';
import { getStatusColor } from '../../theme/colors';

const StatusBadge = ({
  status,
  size = 'md',
  style = {},
}) => {
  const sizeStyles = {
    sm: {
      paddingVertical: theme.spacing.xs,
      paddingHorizontal: theme.spacing.sm,
      fontSize: 11,
    },
    md: {
      paddingVertical: theme.spacing.sm,
      paddingHorizontal: theme.spacing.md,
      fontSize: 12,
    },
    lg: {
      paddingVertical: theme.spacing.md,
      paddingHorizontal: theme.spacing.lg,
      fontSize: 14,
    },
  };

  const sizeStyle = sizeStyles[size];
  const statusColor = getStatusColor(status);

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: statusColor,
          paddingVertical: sizeStyle.paddingVertical,
          paddingHorizontal: sizeStyle.paddingHorizontal,
          borderRadius: theme.borderRadius.full,
        },
        style,
      ]}
    >
      <Text
        style={[
          styles.text,
          {
            fontSize: sizeStyle.fontSize,
          },
        ]}
      >
        {status}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
  },
  text: {
    fontWeight: '600',
    color: theme.colors.white,
  },
});

export default StatusBadge;

/**
 * Error Message Component
 * Displays error alerts with optional action
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../../theme/theme';

const ErrorMessage = ({
  message,
  onDismiss,
  style = {},
  variant = 'error', // 'error' | 'warning' | 'info'
}) => {
  const variantStyles = {
    error: {
      backgroundColor: theme.colors.dangerLight,
      borderColor: theme.colors.danger,
      textColor: theme.colors.text,
    },
    warning: {
      backgroundColor: theme.colors.warningLight,
      borderColor: theme.colors.warning,
      textColor: theme.colors.text,
    },
    info: {
      backgroundColor: theme.colors.infoLight,
      borderColor: theme.colors.info,
      textColor: theme.colors.text,
    },
  };

  const variantStyle = variantStyles[variant];

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: variantStyle.backgroundColor,
          borderColor: variantStyle.borderColor,
        },
        style,
      ]}
    >
      <Text style={[styles.message, { color: variantStyle.textColor }]}>
        {message}
      </Text>
      {onDismiss && (
        <Text
          style={styles.dismiss}
          onPress={onDismiss}
        >
          ✕
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    borderLeftWidth: 4,
    marginBottom: theme.spacing.md,
  },
  message: {
    ...theme.typography.styles.bodyRegular,
    flex: 1,
    marginRight: theme.spacing.md,
  },
  dismiss: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.textSecondary,
  },
});

export default ErrorMessage;

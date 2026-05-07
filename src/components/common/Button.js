/**
 * Reusable Button Component
 * Supports primary, secondary, danger, and disabled variants
 */

import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { theme } from '../../theme/theme';

const Button = ({
  text,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  style = {},
  textStyle = {},
  icon = null,
  children = null,
  ...props
}) => {
  const variantStyles = {
    primary: {
      backgroundColor: theme.colors.primary,
      text: theme.colors.white,
    },
    secondary: {
      backgroundColor: theme.colors.gray100,
      text: theme.colors.primary,
    },
    danger: {
      backgroundColor: theme.colors.danger,
      text: theme.colors.white,
    },
    outline: {
      backgroundColor: 'transparent',
      borderColor: theme.colors.primary,
      borderWidth: 1,
      text: theme.colors.primary,
    },
    ghost: {
      backgroundColor: 'transparent',
      text: theme.colors.primary,
    },
  };

  const sizeStyles = {
    sm: {
      paddingVertical: theme.spacing.sm,
      paddingHorizontal: theme.spacing.md,
      borderRadius: theme.borderRadius.md,
    },
    md: {
      paddingVertical: theme.spacing.md,
      paddingHorizontal: theme.spacing.lg,
      borderRadius: theme.borderRadius.lg,
    },
    lg: {
      paddingVertical: theme.spacing.lg,
      paddingHorizontal: theme.spacing.xxl,
      borderRadius: theme.borderRadius.lg,
    },
  };

  const variantStyle = variantStyles[variant];
  const sizeStyle = sizeStyles[size];

  const buttonDisabled = disabled || loading;

  return (
    <TouchableOpacity
      style={[
        styles.button,
        sizeStyle,
        {
          backgroundColor: variantStyle.backgroundColor,
          borderColor: variantStyle.borderColor,
          borderWidth: variantStyle.borderWidth || 0,
          opacity: buttonDisabled ? 0.5 : 1,
        },
        style,
      ]}
      onPress={onPress}
      disabled={buttonDisabled}
      activeOpacity={0.7}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={variantStyle.text} size="small" />
      ) : (
        <>
          {icon}
          {text && (
            <Text
              style={[
                styles.text,
                { color: variantStyle.text },
                textStyle,
              ]}
            >
              {text}
            </Text>
          )}
          {children}
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    ...theme.typography.styles.button,
    marginLeft: theme.spacing.sm,
  },
});

export default Button;

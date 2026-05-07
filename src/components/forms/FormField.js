/**
 * Form Field Component
 * Wraps input with label, error state, and consistent styling
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Input from '../common/Input';
import { theme } from '../../theme/theme';

const FormField = ({
  label,
  required = false,
  error,
  helperText,
  ...inputProps
}) => {
  return (
    <View style={styles.container}>
      {label && (
        <View style={styles.labelContainer}>
          <Text style={styles.label}>
            {label}
          </Text>
          {required && (
            <Text style={styles.required}>
              *
            </Text>
          )}
        </View>
      )}
      <Input
        error={error}
        {...inputProps}
      />
      {helperText && !error && (
        <Text style={styles.helperText}>
          {helperText}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.lg,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  label: {
    ...theme.typography.styles.labelLarge,
    color: theme.colors.text,
  },
  required: {
    ...theme.typography.styles.labelLarge,
    color: theme.colors.danger,
    marginLeft: theme.spacing.xs,
  },
  helperText: {
    ...theme.typography.styles.caption,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.sm,
  },
});

export default FormField;

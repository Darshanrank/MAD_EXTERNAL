/**
 * Reusable Input Component
 * Handles text input with validation state styling
 */

import React from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';
import { theme } from '../../theme/theme';

const Input = ({
  label,
  placeholder,
  value,
  onChangeText,
  error,
  multiline = false,
  numberOfLines = 1,
  secureTextEntry = false,
  disabled = false,
  style = {},
  inputStyle = {},
  labelStyle = {},
  containerStyle = {},
  ...props
}) => {
  const borderColor = error ? theme.colors.danger : theme.colors.border;

  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <Text style={[styles.label, labelStyle]}>
          {label}
        </Text>
      )}
      <TextInput
        style={[
          styles.input,
          {
            borderColor,
            backgroundColor: disabled ? theme.colors.gray100 : theme.colors.white,
            minHeight: multiline ? 100 : 44,
          },
          inputStyle,
        ]}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.textTertiary}
        value={value}
        onChangeText={onChangeText}
        multiline={multiline}
        numberOfLines={numberOfLines}
        secureTextEntry={secureTextEntry}
        editable={!disabled}
        {...props}
      />
      {error && (
        <Text style={styles.error}>
          {error}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.lg,
  },
  label: {
    ...theme.typography.styles.labelLarge,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  input: {
    ...theme.typography.styles.bodyRegular,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    color: theme.colors.text,
  },
  error: {
    ...theme.typography.styles.caption,
    color: theme.colors.danger,
    marginTop: theme.spacing.sm,
  },
});

export default Input;

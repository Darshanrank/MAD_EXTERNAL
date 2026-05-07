/**
 * Loading Spinner Component
 * Displays centered activity indicator
 */

import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { theme } from '../../theme/theme';

const LoadingSpinner = ({
  size = 'large',
  color = theme.colors.primary,
  message = null,
  fullScreen = false,
  style = {},
}) => {
  const containerStyle = fullScreen
    ? [styles.containerFullScreen]
    : [styles.containerInline];

  return (
    <View style={[...containerStyle, style]}>
      <ActivityIndicator
        size={size}
        color={color}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  containerInline: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: theme.spacing.xxl,
  },
  containerFullScreen: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
});

export default LoadingSpinner;

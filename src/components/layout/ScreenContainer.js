/**
 * Screen Container Layout Component
 * Wraps screens with safe area, padding, and consistent styling
 */

import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { theme } from '../../theme/theme';

const ScreenContainer = ({
  children,
  scrollable = true,
  backgroundColor = theme.colors.background,
  padding = theme.spacing.lg,
  style = {},
  contentContainerStyle = {},
}) => {
  const containerStyle = {
    flex: 1,
    backgroundColor,
  };

  const innerPadding = {
    paddingHorizontal: padding,
    paddingVertical: padding,
  };

  if (scrollable) {
    return (
      <ScrollView
        style={[containerStyle, style]}
        contentContainerStyle={[innerPadding, contentContainerStyle]}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    );
  }

  return (
    <View style={[containerStyle, style]}>
      <View style={[innerPadding, contentContainerStyle]}>
        {children}
      </View>
    </View>
  );
};

export default ScreenContainer;

/**
 * Search Screen (Placeholder)
 * Advanced search and filtering
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ScreenContainer from '../../../components/layout/ScreenContainer';
import { theme } from '../../../theme/theme';

const SearchScreen = () => {
  return (
    <ScreenContainer>
      <View style={styles.container}>
        <Text style={styles.title}>Search</Text>
        <Text style={styles.subtitle}>Coming Soon...</Text>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    ...theme.typography.styles.h2,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  subtitle: {
    ...theme.typography.styles.bodyRegular,
    color: theme.colors.textSecondary,
  },
});

export default SearchScreen;

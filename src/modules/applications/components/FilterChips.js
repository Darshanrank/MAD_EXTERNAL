/**
 * Filter Chips Component
 * Display and manage active filters
 */

import React from 'react';
import { View, StyleSheet, ScrollView, Pressable, Text } from 'react-native';
import { theme } from '../../../theme/theme';
import { Ionicons } from '@expo/vector-icons';
import { APPLICATION_STATUS } from '../../../constants/statusConstants';

const FilterChips = ({ activeFilters, onRemoveFilter, onClearAll }) => {
  if (!activeFilters || Object.keys(activeFilters).length === 0) {
    return null;
  }

  const hasFilters =
    Object.entries(activeFilters).some(([key, value]) => {
      if (Array.isArray(value)) return value.length > 0;
      return value !== null && value !== undefined && value !== '';
    });

  if (!hasFilters) {
    return null;
  }

  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {activeFilters.status && activeFilters.status.length > 0 && (
          activeFilters.status.map((status) => (
            <Pressable
              key={`status-${status}`}
              onPress={() => onRemoveFilter('status', status)}
              style={styles.chip}
            >
              <Text style={styles.chipText}>{status}</Text>
              <Ionicons
                name="close-circle"
                size={14}
                color={theme.colors.white}
                style={styles.chipIcon}
              />
            </Pressable>
          ))
        )}

        {activeFilters.resumeId && (
          <Pressable
            onPress={() => onRemoveFilter('resumeId', null)}
            style={styles.chip}
          >
            <Text style={styles.chipText}>Resume Selected</Text>
            <Ionicons
              name="close-circle"
              size={14}
              color={theme.colors.white}
              style={styles.chipIcon}
            />
          </Pressable>
        )}

        {activeFilters.searchTerm && (
          <Pressable
            onPress={() => onRemoveFilter('searchTerm', null)}
            style={styles.chip}
          >
            <Text style={styles.chipText}>
              "{activeFilters.searchTerm}"
            </Text>
            <Ionicons
              name="close-circle"
              size={14}
              color={theme.colors.white}
              style={styles.chipIcon}
            />
          </Pressable>
        )}

        {hasFilters && (
          <Pressable
            onPress={onClearAll}
            style={[styles.chip, styles.clearChip]}
          >
            <Text style={styles.clearChipText}>Clear all</Text>
          </Pressable>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    backgroundColor: theme.colors.background,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.full,
    marginRight: theme.spacing.md,
  },
  chipText: {
    ...theme.typography.styles.caption,
    color: theme.colors.white,
    fontWeight: '600',
  },
  chipIcon: {
    marginLeft: theme.spacing.xs,
  },
  clearChip: {
    backgroundColor: theme.colors.textSecondary,
  },
  clearChipText: {
    ...theme.typography.styles.caption,
    color: theme.colors.white,
    fontWeight: '600',
  },
});

export default FilterChips;

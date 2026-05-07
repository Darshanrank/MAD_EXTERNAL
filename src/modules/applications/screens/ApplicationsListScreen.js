/**
 * Applications List Screen
 * Display all job applications with filtering and search
 */

import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  RefreshControl,
  Pressable,
  Text,
  Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import useApplications from '../hooks/useApplications';
import ScreenContainer from '../../../components/layout/ScreenContainer';
import Input from '../../../components/common/Input';
import LoadingSpinner from '../../../components/common/LoadingSpinner';
import EmptyState from '../../../components/common/EmptyState';
import ErrorMessage from '../../../components/common/ErrorMessage';
import ApplicationCard from '../components/ApplicationCard';
import FilterChips from '../components/FilterChips';
import { theme } from '../../../theme/theme';
import { Ionicons } from '@expo/vector-icons';
import { APPLICATION_STATUS } from '../../../constants/statusConstants';

const ApplicationsListScreen = ({ navigation }) => {
  const {
    applications,
    isLoading,
    error,
    filters,
    setFilters,
    setFilter,
    clearFilters,
    loadApplications,
    updateStatus,
    deleteApplication,
    searchApplications,
  } = useApplications();

  const [searchTerm, setSearchTerm] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  useFocusEffect(
    React.useCallback(() => {
      loadApplications();
    }, [])
  );

  const handleSearch = async (term) => {
    setSearchTerm(term);
    if (term.trim()) {
      await searchApplications(term);
    } else {
      loadApplications();
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await loadApplications();
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleStatusChange = (applicationId) => {
    const app = applications.find((a) => a.id === applicationId);
    if (!app) return;

    // Get available next statuses
    const nextStatuses = Object.values(APPLICATION_STATUS).filter(
      (status) => status !== app.status
    );

    Alert.alert('Update Status', `Change status to:`, [
      ...nextStatuses.map((status) => ({
        text: status,
        onPress: () => {
          updateStatus(applicationId, status);
        },
      })),
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleDeleteApplication = (applicationId) => {
    Alert.alert(
      'Delete Application',
      'Are you sure you want to delete this application?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteApplication(applicationId),
        },
      ]
    );
  };

  const handleFilterRemove = (filterKey, value) => {
    if (filterKey === 'status') {
      const updatedStatuses = filters.status.filter((s) => s !== value);
      if (updatedStatuses.length === 0) {
        setFilter('status', []);
      } else {
        setFilter('status', updatedStatuses);
      }
    } else {
      setFilter(filterKey, null);
    }
  };

  const renderApplicationItem = ({ item }) => (
    <ApplicationCard
      application={item}
      onPress={() =>
        navigation.navigate('ApplicationDetail', {
          applicationId: item.id,
        })
      }
      onEdit={() =>
        navigation.navigate('EditApplication', {
          applicationId: item.id,
        })
      }
      onDelete={handleDeleteApplication}
      onStatusChange={handleStatusChange}
    />
  );

  return (
    <ScreenContainer>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons
            name="search"
            size={20}
            color={theme.colors.textSecondary}
          />
          <Input
            placeholder="Search companies or roles..."
            value={searchTerm}
            onChangeText={handleSearch}
            style={styles.searchInput}
          />
        </View>
      </View>

      {/* Active Filters */}
      {(filters.status?.length > 0 ||
        filters.resumeId ||
        filters.searchTerm) && (
        <FilterChips
          activeFilters={filters}
          onRemoveFilter={handleFilterRemove}
          onClearAll={clearFilters}
        />
      )}

      {/* Error Message */}
      {error && (
        <View style={styles.errorContainer}>
          <ErrorMessage message={error} variant="error" />
        </View>
      )}

      {/* Loading State */}
      {isLoading && !isRefreshing && (
        <View style={styles.centerContainer}>
          <LoadingSpinner fullscreen />
        </View>
      )}

      {/* Applications List */}
      {!isLoading && (
        <FlatList
          data={applications}
          renderItem={renderApplicationItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={handleRefresh}
              colors={[theme.colors.primary]}
            />
          }
          ListEmptyComponent={
            <EmptyState
              icon="briefcase-outline"
              title="No Applications Yet"
              message={
                searchTerm
                  ? 'No applications match your search'
                  : 'Start tracking your job applications here'
              }
              actionText={!searchTerm ? 'Add Application' : undefined}
              onAction={() => navigation.navigate('CreateApplication')}
            />
          }
        />
      )}

      {/* Floating Action Button */}
      <Pressable
        style={styles.fab}
        onPress={() => navigation.navigate('CreateApplication')}
      >
        <Ionicons name="add" size={28} color={theme.colors.white} />
      </Pressable>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    gap: theme.spacing.md,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    backgroundColor: theme.colors.background,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    gap: theme.spacing.sm,
  },
  searchInput: {
    flex: 1,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: 0,
  },
  errorContainer: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContainer: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
  },
  fab: {
    position: 'absolute',
    bottom: theme.spacing.lg,
    right: theme.spacing.lg,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...theme.shadows.elevation8,
  },
});

export default ApplicationsListScreen;

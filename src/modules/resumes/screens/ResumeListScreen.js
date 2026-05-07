/**
 * Resume List Screen
 * Displays all resumes with create, edit, delete options
 */

import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import useResumes from '../hooks/useResumes';
import ResumeCard from '../components/ResumeCard';
import ScreenContainer from '../../../components/layout/ScreenContainer';
import Button from '../../../components/common/Button';
import LoadingSpinner from '../../../components/common/LoadingSpinner';
import EmptyState from '../../../components/common/EmptyState';
import ErrorMessage from '../../../components/common/ErrorMessage';
import { theme } from '../../../theme/theme';
import { Ionicons } from '@expo/vector-icons';

const ResumeListScreen = ({ navigation }) => {
  const { resumes, isLoading, error, loadResumes, deleteResume, clearError } = useResumes();
  const [refreshing, setRefreshing] = useState(false);

  // Load resumes when screen is focused
  useFocusEffect(
    React.useCallback(() => {
      loadResumes().catch((err) => {
        console.error('Error loading resumes:', err);
      });
    }, [loadResumes])
  );

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await loadResumes();
    } finally {
      setRefreshing(false);
    }
  };

  const handleCreateResume = () => {
    navigation.navigate('CreateResume');
  };

  const handleEditResume = (resumeId) => {
    navigation.navigate('EditResume', { resumeId });
  };

  const handleDeleteResume = (resumeId) => {
    deleteResume(resumeId).catch((err) => {
      console.error('Error deleting resume:', err);
    });
  };

  const handleViewResume = (resumeId) => {
    navigation.navigate('ResumeDetail', { resumeId });
  };

  if (isLoading && resumes.length === 0) {
    return <LoadingSpinner />;
  }

  return (
    <ScreenContainer scrollable={false} style={styles.container}>
      {error && (
        <ErrorMessage
          message={error}
          onDismiss={clearError}
          variant="error"
          style={styles.errorMessage}
        />
      )}

      {resumes.length === 0 ? (
        <EmptyState
          icon={<Ionicons name="document-outline" size={64} color={theme.colors.gray300} />}
          title="No Resumes Yet"
          description="Create your first resume to get started"
          action={
            <Button
              text="Create Resume"
              onPress={handleCreateResume}
              variant="primary"
              size="lg"
            />
          }
        />
      ) : (
        <View style={styles.content}>
          <FlatList
            data={resumes}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <ResumeCard
                resume={item}
                onPress={handleViewResume}
                onEdit={handleEditResume}
                onDelete={handleDeleteResume}
              />
            )}
            refreshing={refreshing}
            onRefresh={handleRefresh}
            ListFooterComponent={
              <Button
                text="+ Create New Resume"
                onPress={handleCreateResume}
                variant="primary"
                size="lg"
                style={styles.createButton}
              />
            }
            ListFooterComponentStyle={styles.footer}
          />
        </View>
      )}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  errorMessage: {
    marginBottom: theme.spacing.lg,
  },
  content: {
    flex: 1,
  },
  footer: {
    paddingVertical: theme.spacing.lg,
  },
  createButton: {
    marginBottom: theme.spacing.lg,
  },
});

export default ResumeListScreen;

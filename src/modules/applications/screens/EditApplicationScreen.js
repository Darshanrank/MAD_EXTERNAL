/**
 * Edit Application Screen
 * Form for editing an existing job application
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  Pressable,
  Text,
  FlatList,
} from 'react-native';
import { Controller } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useFocusEffect } from '@react-navigation/native';
import useApplications from '../hooks/useApplications';
import useResumes from '../../resumes/hooks/useResumes';
import ScreenContainer from '../../../components/layout/ScreenContainer';
import FormField from '../../../components/forms/FormField';
import Input from '../../../components/common/Input';
import Button from '../../../components/common/Button';
import Card from '../../../components/common/Card';
import LoadingSpinner from '../../../components/common/LoadingSpinner';
import ErrorMessage from '../../../components/common/ErrorMessage';
import { theme } from '../../../theme/theme';
import { applicationFormSchema } from '../validations/applicationValidation';
import { Ionicons } from '@expo/vector-icons';

const EditApplicationScreen = ({ route, navigation }) => {
  const { applicationId } = route.params;  const {
    getApplicationDetails,
    updateApplication,
    isLoading: appLoading,
    error,
  } = useApplications();
  const { loadResumes, resumes } = useResumes();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showResumeSelector, setShowResumeSelector] = useState(false);
  const [selectedResume, setSelectedResume] = useState(null);
  const [applicationData, setApplicationData] = useState(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(applicationFormSchema),
    mode: 'onBlur',
  });

  useFocusEffect(
    React.useCallback(() => {
      const loadApplication = async () => {
        try {
          const data = await getApplicationDetails(applicationId);
          setApplicationData(data);
          setSelectedResume({ id: data.resumeId, title: data.resumeTitle });
          reset({
            company: data.company,
            role: data.role,
            appliedDate: data.appliedDate,
            notes: data.notes || '',
          });
        } catch (err) {
          console.error('Error loading application:', err);
          Alert.alert('Error', 'Failed to load application');
        }
      };

      const loadData = async () => {
        await loadResumes();
        await loadApplication();
      };

      loadData();
    }, [applicationId])
  );

  const onSubmit = async (data) => {
    if (!selectedResume) {
      Alert.alert('Error', 'Please select a resume');
      return;
    }

    setIsSubmitting(true);
    try {
      await updateApplication(applicationId, {
        company: data.company,
        role: data.role,
        resumeId: selectedResume.id,
        appliedDate: data.appliedDate,
        notes: data.notes,
      });

      Alert.alert('Success', 'Application updated successfully!', [
        {
          text: 'OK',
          onPress: () => {
            navigation.goBack();
          },
        },
      ]);
    } catch (err) {
      console.error('Error updating application:', err);
      Alert.alert('Error', 'Failed to update application');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderResumeItem = ({ item }) => (
    <Pressable
      onPress={() => {
        setSelectedResume(item);
        setShowResumeSelector(false);
      }}
      style={styles.resumeOption}
    >
      <View style={styles.resumeOptionContent}>
        <Text style={styles.resumeOptionTitle}>{item.title}</Text>
        {item.summary && (
          <Text style={styles.resumeOptionSummary} numberOfLines={2}>
            {item.summary}
          </Text>
        )}
      </View>
      {selectedResume?.id === item.id && (
        <Ionicons
          name="checkmark-circle"
          size={20}
          color={theme.colors.primary}
        />
      )}
    </Pressable>
  );

  if (appLoading) {
    return (
      <ScreenContainer>
        <LoadingSpinner fullscreen />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      {error && (
        <View style={styles.errorContainer}>
          <ErrorMessage message={error} variant="error" />
        </View>
      )}

      <ScrollView showsVerticalScrollIndicator={false}>
        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Edit Application</Text>

          <FormField
            label="Company Name"
            required
            error={errors.company?.message}
          >
            <Controller
              control={control}
              name="company"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  placeholder="e.g., Google"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </FormField>

          <FormField
            label="Job Role/Position"
            required
            error={errors.role?.message}
          >
            <Controller
              control={control}
              name="role"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  placeholder="e.g., Senior Software Engineer"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </FormField>

          <FormField
            label="Select Resume"
            required
            error={errors.resumeId?.message}
          >
            <Pressable
              onPress={() => setShowResumeSelector(!showResumeSelector)}
              style={styles.resumeSelector}
            >
              <View style={styles.resumeSelectorContent}>
                {selectedResume ? (
                  <View style={styles.selectedResume}>
                    <Ionicons
                      name="document"
                      size={16}
                      color={theme.colors.primary}
                      style={styles.resumeIcon}
                    />
                    <Text style={styles.selectedResumeText}>
                      {selectedResume.title}
                    </Text>
                  </View>
                ) : (
                  <Text style={styles.resumeSelectorPlaceholder}>
                    Choose a resume
                  </Text>
                )}
              </View>              <Ionicons
                name={
                  showResumeSelector
                    ? 'chevron-up'
                    : 'chevron-down'
                }
                size={20}
                color={theme.colors.textSecondary}
              />
            </Pressable>
          </FormField>

          {/* Resume Selector Modal */}
          {showResumeSelector && (
            <View style={styles.resumeList}>
              {resumes && resumes.length > 0 ? (
                <FlatList
                  scrollEnabled={false}
                  data={resumes}
                  renderItem={renderResumeItem}
                  keyExtractor={(item) => item.id}
                  ItemSeparatorComponent={() => (
                    <View style={styles.separator} />
                  )}
                />
              ) : (
                <Text style={styles.noResumesText}>
                  No resumes available
                </Text>
              )}
            </View>
          )}

          <FormField
            label="Application Date"
            required
            error={errors.appliedDate?.message}
          >
            <Controller
              control={control}
              name="appliedDate"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  placeholder="YYYY-MM-DD"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </FormField>

          <FormField label="Notes" error={errors.notes?.message}>
            <Controller
              control={control}
              name="notes"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  placeholder="Add any notes (optional)"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  multiline
                  numberOfLines={3}
                />
              )}
            />
          </FormField>

          <View style={styles.actions}>
            <Button
              variant="secondary"
              size="medium"
              onPress={() => navigation.goBack()}
              disabled={isSubmitting}
              style={styles.actionButton}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="medium"
              onPress={handleSubmit(onSubmit)}
              disabled={isSubmitting}
              style={styles.actionButton}
            >
              {isSubmitting ? (
                <LoadingSpinner size="small" />
              ) : (
                'Update Application'
              )}
            </Button>
          </View>
        </Card>
      </ScrollView>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  errorContainer: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
  },
  card: {
    marginHorizontal: theme.spacing.lg,
    marginVertical: theme.spacing.lg,
  },
  cardTitle: {
    ...theme.typography.styles.h3,
    color: theme.colors.text,
    marginBottom: theme.spacing.lg,
  },
  resumeSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    backgroundColor: theme.colors.background,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
  },
  resumeSelectorContent: {
    flex: 1,
  },
  selectedResume: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  resumeIcon: {
    width: 16,
  },
  selectedResumeText: {
    ...theme.typography.styles.body2,
    color: theme.colors.text,
  },
  resumeSelectorPlaceholder: {
    ...theme.typography.styles.body2,
    color: theme.colors.textTertiary,
  },
  resumeList: {
    maxHeight: 250,
    marginTop: theme.spacing.md,
    backgroundColor: theme.colors.background,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    overflow: 'hidden',
  },
  resumeOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
  },
  resumeOptionContent: {
    flex: 1,
    marginRight: theme.spacing.md,
  },
  resumeOptionTitle: {
    ...theme.typography.styles.body2,
    color: theme.colors.text,
    fontWeight: '600',
  },
  resumeOptionSummary: {
    ...theme.typography.styles.caption,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs,
  },
  separator: {
    height: 1,
    backgroundColor: theme.colors.border,
  },
  noResumesText: {
    ...theme.typography.styles.body2,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    paddingVertical: theme.spacing.lg,
  },
  actions: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    marginTop: theme.spacing.lg,
  },
  actionButton: {
    flex: 1,
  },
});

export default EditApplicationScreen;

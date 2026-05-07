/**
 * Edit Resume Screen (Placeholder)
 * Form for editing an existing resume
 */

import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import useResumes from '../hooks/useResumes';
import useResumeForm from '../hooks/useResumeForm';
import ScreenContainer from '../../../components/layout/ScreenContainer';
import ResumeForm from '../components/ResumeForm';
import LoadingSpinner from '../../../components/common/LoadingSpinner';
import ErrorMessage from '../../../components/common/ErrorMessage';
import { theme } from '../../../theme/theme';

const EditResumeScreen = ({ route, navigation }) => {
  const { resumeId } = route.params;
  const { updateResume, getResumeDetails, isLoading, error } = useResumes();
  const [resumeData, setResumeData] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    control,
    handleSubmit,
    errors,
    sections,
    addEducation,
    removeEducation,
    addExperience,
    removeExperience,
    addSkill,
    removeSkill,
  } = useResumeForm();

  useFocusEffect(
    React.useCallback(() => {
      const loadResume = async () => {
        try {
          const data = await getResumeDetails(resumeId);
          setResumeData(data);
        } catch (err) {
          console.error('Error loading resume:', err);
          Alert.alert('Error', 'Failed to load resume details');
        }
      };

      loadResume();
    }, [resumeId, getResumeDetails])
  );

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      await updateResume(resumeId, {
        title: data.title,
        summary: data.summary,
      });
      Alert.alert('Success', 'Resume updated successfully!', [
        {
          text: 'OK',
          onPress: () => {
            navigation.goBack();
          },
        },
      ]);
    } catch (err) {
      console.error('Error updating resume:', err);
      Alert.alert('Error', 'Failed to update resume');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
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
      <ResumeForm
        control={control}
        handleSubmit={handleSubmit}
        errors={errors}
        sections={sections}
        addEducation={addEducation}
        removeEducation={removeEducation}
        addExperience={addExperience}
        removeExperience={removeExperience}
        addSkill={addSkill}
        removeSkill={removeSkill}
        onSubmit={onSubmit}
        isSubmitting={isSubmitting}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  errorContainer: {
    padding: theme.spacing.lg,
  },
});

export default EditResumeScreen;

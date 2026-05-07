/**
 * Create Resume Screen
 * Form for creating a new resume
 */

import React, { useState } from 'react';
import { StyleSheet, Alert, View } from 'react-native';
import useResumes from '../hooks/useResumes';
import useResumeForm from '../hooks/useResumeForm';
import ScreenContainer from '../../../components/layout/ScreenContainer';
import ResumeForm from '../components/ResumeForm';
import ErrorMessage from '../../../components/common/ErrorMessage';
import { theme } from '../../../theme/theme';

const CreateResumeScreen = ({ navigation }) => {
  const { createResume, error, clearError } = useResumes();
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
    reset,
  } = useResumeForm();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      await createResume({
        title: data.title,
        summary: data.summary,
      });
      Alert.alert('Success', 'Resume created successfully!', [
        {
          text: 'OK',
          onPress: () => {
            reset();
            navigation.goBack();
          },
        },
      ]);
    } catch (err) {
      console.error('Error creating resume:', err);
      Alert.alert('Error', 'Failed to create resume');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ScreenContainer>
      {error && (
        <View style={styles.errorContainer}>
          <ErrorMessage
            message={error}
            onDismiss={clearError}
            variant="error"
          />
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
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
  },
});

export default CreateResumeScreen;

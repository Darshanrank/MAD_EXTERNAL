/**
 * Education Input Component
 * Interactive form for adding/editing education entries
 */

import React, { useState } from 'react';
import { View, StyleSheet, Alert, ScrollView } from 'react-native';
import { Controller } from 'react-hook-form';
import FormField from '../../../components/forms/FormField';
import Button from '../../../components/common/Button';
import Card from '../../../components/common/Card';
import ErrorMessage from '../../../components/common/ErrorMessage';
import { theme } from '../../../theme/theme';
import { educationFormSchema } from '../validations/resumeValidation';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';

const EducationInput = ({ onAdd, onCancel, initialData = null }) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(educationFormSchema),
    mode: 'onBlur',
    defaultValues: initialData || {
      institution: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
      isCurrent: false,
    },
  });

  const [isCurrent, setIsCurrent] = useState(initialData?.isCurrent || false);

  const onSubmit = (data) => {
    onAdd({
      ...data,
      isCurrent,
    });
    reset();
    setIsCurrent(false);
  };

  return (
    <Card style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <FormField
          label="Institution Name"
          required
          error={errors.institution?.message}
        >
          <Controller
            control={control}
            name="institution"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                placeholder="e.g., Stanford University"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
              />
            )}
          />
        </FormField>

        <FormField
          label="Degree"
          required
          error={errors.degree?.message}
        >
          <Controller
            control={control}
            name="degree"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                placeholder="e.g., Bachelor of Science"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
              />
            )}
          />
        </FormField>

        <FormField
          label="Field of Study"
          error={errors.field?.message}
        >
          <Controller
            control={control}
            name="field"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                placeholder="e.g., Computer Science"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
              />
            )}
          />
        </FormField>

        <FormField
          label="Start Date"
          required
          error={errors.startDate?.message}
        >
          <Controller
            control={control}
            name="startDate"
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

        {!isCurrent && (
          <FormField
            label="End Date"
            error={errors.endDate?.message}
          >
            <Controller
              control={control}
              name="endDate"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  placeholder="YYYY-MM-DD or leave empty"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </FormField>
        )}

        <View style={styles.actions}>
          <Button
            variant="secondary"
            size="medium"
            onPress={onCancel}
            style={styles.cancelButton}
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            size="medium"
            onPress={handleSubmit(onSubmit)}
            style={styles.addButton}
          >
            {initialData ? 'Update' : 'Add'} Education
          </Button>
        </View>
      </ScrollView>
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: theme.spacing.md,
    padding: theme.spacing.lg,
  },
  actions: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    marginTop: theme.spacing.lg,
  },
  cancelButton: {
    flex: 1,
  },
  addButton: {
    flex: 1,
  },
});

// Reuse Input from components
import Input from '../../../components/common/Input';

export default EducationInput;

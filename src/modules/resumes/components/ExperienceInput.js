/**
 * Experience Input Component
 * Interactive form for adding/editing work experience entries
 */

import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Controller } from 'react-hook-form';
import FormField from '../../../components/forms/FormField';
import Button from '../../../components/common/Button';
import Card from '../../../components/common/Card';
import Input from '../../../components/common/Input';
import { theme } from '../../../theme/theme';
import { experienceFormSchema } from '../validations/resumeValidation';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';

const ExperienceInput = ({ onAdd, onCancel, initialData = null }) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(experienceFormSchema),
    mode: 'onBlur',
    defaultValues: initialData || {
      company: '',
      position: '',
      description: '',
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
          label="Company Name"
          required
          error={errors.company?.message}
        >
          <Controller
            control={control}
            name="company"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                placeholder="e.g., Tech Corp"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
              />
            )}
          />
        </FormField>

        <FormField
          label="Position/Title"
          required
          error={errors.position?.message}
        >
          <Controller
            control={control}
            name="position"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                placeholder="e.g., Senior Developer"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
              />
            )}
          />
        </FormField>

        <FormField
          label="Description"
          error={errors.description?.message}
        >
          <Controller
            control={control}
            name="description"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                placeholder="Key responsibilities and achievements"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                multiline
                numberOfLines={4}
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
            {initialData ? 'Update' : 'Add'} Experience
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

export default ExperienceInput;

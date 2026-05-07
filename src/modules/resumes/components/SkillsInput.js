/**
 * Skills Input Component
 * Interactive form for adding/editing skills
 */

import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Pressable, Text } from 'react-native';
import { Controller } from 'react-hook-form';
import FormField from '../../../components/forms/FormField';
import Button from '../../../components/common/Button';
import Card from '../../../components/common/Card';
import Input from '../../../components/common/Input';
import { theme } from '../../../theme/theme';
import { skillFormSchema } from '../validations/resumeValidation';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { Ionicons } from '@expo/vector-icons';

const SKILL_LEVELS = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'EXPERT'];

const SkillsInput = ({ onAdd, onCancel, initialData = null }) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(skillFormSchema),
    mode: 'onBlur',
    defaultValues: initialData || {
      name: '',
      level: 'INTERMEDIATE',
    },
  });

  const [selectedLevel, setSelectedLevel] = useState(initialData?.level || 'INTERMEDIATE');

  const onSubmit = (data) => {
    onAdd({
      ...data,
      level: selectedLevel,
    });
    reset();
    setSelectedLevel('INTERMEDIATE');
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'BEGINNER':
        return theme.colors.warning;
      case 'INTERMEDIATE':
        return theme.colors.info;
      case 'ADVANCED':
        return theme.colors.success;
      case 'EXPERT':
        return theme.colors.primary;
      default:
        return theme.colors.text;
    }
  };

  return (
    <Card style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <FormField
          label="Skill Name"
          required
          error={errors.name?.message}
        >
          <Controller
            control={control}
            name="name"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                placeholder="e.g., React Native"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
              />
            )}
          />
        </FormField>

        <FormField label="Proficiency Level" required>
          <View style={styles.levelSelector}>
            {SKILL_LEVELS.map((level) => (
              <Pressable
                key={level}
                style={[
                  styles.levelButton,
                  selectedLevel === level && styles.levelButtonActive,
                ]}
                onPress={() => setSelectedLevel(level)}
              >
                <Text
                  style={[
                    styles.levelButtonText,
                    selectedLevel === level && {
                      color: theme.colors.white,
                    },
                  ]}
                >
                  {level}
                </Text>
                {selectedLevel === level && (
                  <Ionicons
                    name="checkmark-circle"
                    size={16}
                    color={theme.colors.white}
                    style={styles.levelCheckmark}
                  />
                )}
              </Pressable>
            ))}
          </View>
        </FormField>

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
            {initialData ? 'Update' : 'Add'} Skill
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
  levelSelector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  levelButton: {
    flex: 1,
    minWidth: '45%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    backgroundColor: theme.colors.background,
    borderWidth: 2,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
  },
  levelButtonActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  levelButtonText: {
    ...theme.typography.styles.body2,
    color: theme.colors.textSecondary,
    fontWeight: '600',
  },
  levelCheckmark: {
    marginLeft: theme.spacing.xs,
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

export default SkillsInput;

/**
 * Resume Form Component
 * Complete form for creating and editing resumes with all sections
 */

import React, { useState } from 'react';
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
import FormField from '../../../components/forms/FormField';
import Button from '../../../components/common/Button';
import Card from '../../../components/common/Card';
import Input from '../../../components/common/Input';
import ErrorMessage from '../../../components/common/ErrorMessage';
import LoadingSpinner from '../../../components/common/LoadingSpinner';
import { theme } from '../../../theme/theme';
import { Ionicons } from '@expo/vector-icons';
import EducationInput from './EducationInput';
import ExperienceInput from './ExperienceInput';
import SkillsInput from './SkillsInput';

const ResumeForm = ({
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
  onSubmit,
  isSubmitting,
}) => {
  const [activeSection, setActiveSection] = useState(null);
  const [editingItem, setEditingItem] = useState(null);

  const handleAddEducation = (education) => {
    if (editingItem?.type === 'education') {
      // Update logic would go here
      setEditingItem(null);
    } else {
      addEducation(education);
    }
    setActiveSection(null);
  };

  const handleAddExperience = (experience) => {
    if (editingItem?.type === 'experience') {
      // Update logic would go here
      setEditingItem(null);
    } else {
      addExperience(experience);
    }
    setActiveSection(null);
  };

  const handleAddSkill = (skill) => {
    if (editingItem?.type === 'skill') {
      // Update logic would go here
      setEditingItem(null);
    } else {
      addSkill(skill);
    }
    setActiveSection(null);
  };

  const handleCancelSection = () => {
    setActiveSection(null);
    setEditingItem(null);
  };

  const renderSectionHeader = (title, count, section) => (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionTitle}>
        <Text style={styles.sectionName}>{title}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{count}</Text>
        </View>
      </View>
      {activeSection !== section && (
        <Button
          variant="ghost"
          size="small"
          onPress={() => setActiveSection(section)}
        >
          + Add
        </Button>
      )}
    </View>
  );

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Resume Header Section */}
      <Card style={styles.card}>
        <Text style={styles.cardTitle}>Basic Information</Text>

        <FormField
          label="Resume Title"
          required
          error={errors.title?.message}
        >
          <Controller
            control={control}
            name="title"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                placeholder="e.g., Senior Developer Resume"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
              />
            )}
          />
        </FormField>

        <FormField
          label="Professional Summary"
          error={errors.summary?.message}
        >
          <Controller
            control={control}
            name="summary"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                placeholder="Brief overview of your professional background"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                multiline
                numberOfLines={4}
              />
            )}
          />
        </FormField>
      </Card>

      {/* Education Section */}
      <Card style={styles.card}>
        {renderSectionHeader('Education', sections.education.length, 'education')}

        {activeSection === 'education' && (
          <EducationInput
            onAdd={handleAddEducation}
            onCancel={handleCancelSection}
            initialData={editingItem?.data}
          />
        )}

        {sections.education.length > 0 && (
          <FlatList
            scrollEnabled={false}
            data={sections.education}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.entryCard}>
                <View style={styles.entryContent}>
                  <Text style={styles.entryTitle}>{item.institution}</Text>
                  <Text style={styles.entrySubtitle}>
                    {item.degree}
                    {item.field ? ` in ${item.field}` : ''}
                  </Text>
                  <Text style={styles.entryDate}>
                    {item.startDate}
                    {item.endDate ? ` - ${item.endDate}` : ' - Present'}
                  </Text>
                </View>
                <View style={styles.entryActions}>
                  <Pressable
                    onPress={() => {
                      setEditingItem({ type: 'education', data: item });
                      setActiveSection('education');
                    }}
                  >
                    <Ionicons
                      name="pencil"
                      size={20}
                      color={theme.colors.primary}
                    />
                  </Pressable>
                  <Pressable onPress={() => removeEducation(item.id)}>
                    <Ionicons
                      name="trash"
                      size={20}
                      color={theme.colors.danger}
                    />
                  </Pressable>
                </View>
              </View>
            )}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
          />
        )}
      </Card>

      {/* Experience Section */}
      <Card style={styles.card}>
        {renderSectionHeader(
          'Experience',
          sections.experience.length,
          'experience'
        )}

        {activeSection === 'experience' && (
          <ExperienceInput
            onAdd={handleAddExperience}
            onCancel={handleCancelSection}
            initialData={editingItem?.data}
          />
        )}

        {sections.experience.length > 0 && (
          <FlatList
            scrollEnabled={false}
            data={sections.experience}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.entryCard}>
                <View style={styles.entryContent}>
                  <Text style={styles.entryTitle}>{item.company}</Text>
                  <Text style={styles.entrySubtitle}>{item.position}</Text>
                  {item.description && (
                    <Text style={styles.entryDescription} numberOfLines={2}>
                      {item.description}
                    </Text>
                  )}
                  <Text style={styles.entryDate}>
                    {item.startDate}
                    {item.endDate ? ` - ${item.endDate}` : ' - Present'}
                  </Text>
                </View>
                <View style={styles.entryActions}>
                  <Pressable
                    onPress={() => {
                      setEditingItem({ type: 'experience', data: item });
                      setActiveSection('experience');
                    }}
                  >
                    <Ionicons
                      name="pencil"
                      size={20}
                      color={theme.colors.primary}
                    />
                  </Pressable>
                  <Pressable onPress={() => removeExperience(item.id)}>
                    <Ionicons
                      name="trash"
                      size={20}
                      color={theme.colors.danger}
                    />
                  </Pressable>
                </View>
              </View>
            )}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
          />
        )}
      </Card>

      {/* Skills Section */}
      <Card style={styles.card}>
        {renderSectionHeader('Skills', sections.skills.length, 'skills')}

        {activeSection === 'skills' && (
          <SkillsInput
            onAdd={handleAddSkill}
            onCancel={handleCancelSection}
            initialData={editingItem?.data}
          />
        )}

        {sections.skills.length > 0 && (
          <View style={styles.skillsContainer}>
            {sections.skills.map((skill) => (
              <View key={skill.id} style={styles.skillChip}>
                <View style={styles.skillContent}>
                  <Text style={styles.skillName}>{skill.name}</Text>
                  <Text style={styles.skillLevel}>{skill.level}</Text>
                </View>
                <Pressable
                  onPress={() => removeSkill(skill.id)}
                  style={styles.skillRemove}
                >
                  <Ionicons
                    name="close-circle"
                    size={18}
                    color={theme.colors.danger}
                  />
                </Pressable>
              </View>
            ))}
          </View>
        )}
      </Card>

      {/* Submit Button */}
      <View style={styles.submitSection}>
        <Button
          variant="primary"
          size="large"
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <LoadingSpinner size="small" />
          ) : (
            'Save Resume'
          )}
        </Button>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: theme.spacing.lg,
  },
  card: {
    marginBottom: theme.spacing.lg,
  },
  cardTitle: {
    ...theme.typography.styles.h3,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: theme.spacing.md,
    marginBottom: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  sectionTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  sectionName: {
    ...theme.typography.styles.h4,
    color: theme.colors.text,
  },
  badge: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.full,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    minWidth: 28,
    alignItems: 'center',
  },
  badgeText: {
    ...theme.typography.styles.caption,
    color: theme.colors.white,
    fontWeight: '600',
  },
  entryCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    backgroundColor: theme.colors.background,
    borderRadius: theme.radius.md,
    marginBottom: theme.spacing.md,
  },
  entryContent: {
    flex: 1,
    marginRight: theme.spacing.md,
  },
  entryTitle: {
    ...theme.typography.styles.body1,
    color: theme.colors.text,
    fontWeight: '600',
    marginBottom: theme.spacing.xs,
  },
  entrySubtitle: {
    ...theme.typography.styles.body2,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
  },
  entryDescription: {
    ...theme.typography.styles.caption,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
  },
  entryDate: {
    ...theme.typography.styles.caption,
    color: theme.colors.textTertiary,
    marginTop: theme.spacing.xs,
  },
  entryActions: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  separator: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginVertical: theme.spacing.sm,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.md,
  },
  skillChip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: theme.colors.primary + '20',
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.radius.full,
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  skillContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  skillName: {
    ...theme.typography.styles.body2,
    color: theme.colors.primary,
    fontWeight: '600',
  },
  skillLevel: {
    ...theme.typography.styles.caption,
    color: theme.colors.textSecondary,
  },
  skillRemove: {
    marginLeft: theme.spacing.md,
  },
  submitSection: {
    paddingVertical: theme.spacing.lg,
  },
});

export default ResumeForm;

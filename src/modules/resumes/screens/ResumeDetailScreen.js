/**
 * Resume Detail Screen
 * Shows full resume details with all sections
 */

import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import useResumes from '../hooks/useResumes';
import ScreenContainer from '../../../components/layout/ScreenContainer';
import Card from '../../../components/common/Card';
import Button from '../../../components/common/Button';
import LoadingSpinner from '../../../components/common/LoadingSpinner';
import EmptyState from '../../../components/common/EmptyState';
import { theme } from '../../../theme/theme';
import { dateUtils } from '../../../utils/dateUtils';
import { Ionicons } from '@expo/vector-icons';

const ResumeDetailScreen = ({ route, navigation }) => {
  const { resumeId } = route.params;
  const { getResumeDetails, deleteResume } = useResumes();
  const [resume, setResume] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useFocusEffect(
    React.useCallback(() => {
      const loadResume = async () => {
        setIsLoading(true);
        try {
          const data = await getResumeDetails(resumeId);
          setResume(data);
        } catch (err) {
          console.error('Error loading resume:', err);
        } finally {
          setIsLoading(false);
        }
      };

      loadResume();
    }, [resumeId, getResumeDetails])
  );

  const handleEdit = () => {
    navigation.navigate('EditResume', { resumeId });
  };

  const handleDelete = () => {
    Alert.alert('Delete Resume', 'Are you sure you want to delete this resume?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        onPress: async () => {
          try {
            await deleteResume(resumeId);
            navigation.goBack();
          } catch (err) {
            console.error('Error deleting resume:', err);
          }
        },
        style: 'destructive',
      },
    ]);
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!resume) {
    return (
      <EmptyState
        icon={<Ionicons name="alert-circle-outline" size={64} color={theme.colors.danger} />}
        title="Resume Not Found"
        description="The resume you're looking for doesn't exist"
      />
    );
  }

  return (
    <ScreenContainer scrollable>
      {/* Header */}
      <Card
        title={resume.title}
        subtitle={`Last updated ${dateUtils.getRelativeTime(resume.updatedAt)}`}
        style={styles.headerCard}
      >
        {resume.summary && (
          <Text style={styles.summary}>
            {resume.summary}
          </Text>
        )}
      </Card>

      {/* Education Section */}
      {resume.education && resume.education.length > 0 && (
        <Card title="Education" style={styles.sectionCard}>
          {resume.education.map((edu, index) => (
            <View key={edu.id} style={[styles.entry, index > 0 && styles.entryWithBorder]}>
              <Text style={styles.entryTitle}>
                {edu.degree}
                {edu.field && ` in ${edu.field}`}
              </Text>
              <Text style={styles.entrySubtitle}>
                {edu.institution}
              </Text>
              <Text style={styles.entryDate}>
                {dateUtils.formatDate(edu.startDate)}
                {edu.endDate && ` - ${dateUtils.formatDate(edu.endDate)}`}
              </Text>
              {edu.description && (
                <Text style={styles.entryDescription}>
                  {edu.description}
                </Text>
              )}
            </View>
          ))}
        </Card>
      )}

      {/* Experience Section */}
      {resume.experience && resume.experience.length > 0 && (
        <Card title="Experience" style={styles.sectionCard}>
          {resume.experience.map((exp, index) => (
            <View key={exp.id} style={[styles.entry, index > 0 && styles.entryWithBorder]}>
              <Text style={styles.entryTitle}>
                {exp.position}
              </Text>
              <Text style={styles.entrySubtitle}>
                {exp.company}
              </Text>
              <Text style={styles.entryDate}>
                {dateUtils.formatDate(exp.startDate)}
                {exp.endDate && ` - ${dateUtils.formatDate(exp.endDate)}`}
              </Text>
              {exp.description && (
                <Text style={styles.entryDescription}>
                  {exp.description}
                </Text>
              )}
            </View>
          ))}
        </Card>
      )}

      {/* Skills Section */}
      {resume.skills && resume.skills.length > 0 && (
        <Card title="Skills" style={styles.sectionCard}>
          <View style={styles.skillsContainer}>
            {resume.skills.map((skill) => (
              <View key={skill.id} style={styles.skillTag}>
                <Text style={styles.skillName}>
                  {skill.name}
                </Text>
                {skill.level && (
                  <Text style={styles.skillLevel}>
                    • {skill.level}
                  </Text>
                )}
              </View>
            ))}
          </View>
        </Card>
      )}

      {/* Action Buttons */}
      <View style={styles.actionContainer}>
        <Button
          text="Edit Resume"
          onPress={handleEdit}
          variant="primary"
          size="lg"
          style={styles.button}
        />
        <Button
          text="Delete Resume"
          onPress={handleDelete}
          variant="danger"
          size="lg"
        />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  headerCard: {
    marginBottom: theme.spacing.lg,
  },
  summary: {
    ...theme.typography.styles.bodyRegular,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.md,
  },
  sectionCard: {
    marginBottom: theme.spacing.lg,
  },
  entry: {
    paddingVertical: theme.spacing.md,
  },
  entryWithBorder: {
    borderTopColor: theme.colors.divider,
    borderTopWidth: 1,
  },
  entryTitle: {
    ...theme.typography.styles.h5,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  entrySubtitle: {
    ...theme.typography.styles.bodySmall,
    color: theme.colors.primary,
    fontWeight: '600',
  },
  entryDate: {
    ...theme.typography.styles.caption,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs,
  },
  entryDescription: {
    ...theme.typography.styles.bodySmall,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.md,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.md,
  },
  skillTag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    backgroundColor: theme.colors.primaryLight,
    borderRadius: theme.borderRadius.full,
  },
  skillName: {
    ...theme.typography.styles.labelRegular,
    color: theme.colors.white,
  },
  skillLevel: {
    ...theme.typography.styles.caption,
    color: theme.colors.white,
    marginLeft: theme.spacing.xs,
  },
  actionContainer: {
    gap: theme.spacing.md,
    marginVertical: theme.spacing.xl,
  },
  button: {
    marginBottom: theme.spacing.md,
  },
});

export default ResumeDetailScreen;

/**
 * Resume Card Component
 * Displays resume summary in list
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from '../../../components/common/Card';
import { theme } from '../../../theme/theme';
import { dateUtils } from '../../../utils/dateUtils';

const ResumeCard = ({
  resume,
  onPress,
  onDelete,
  onEdit,
}) => {
  return (
    <TouchableOpacity onPress={() => onPress(resume.id)}>
      <Card
        title={resume.title}
        subtitle={`Created ${dateUtils.getRelativeTime(resume.createdAt)}`}
        elevated
        style={styles.card}
        action={
          <View style={styles.actionButtons}>
            <TouchableOpacity onPress={() => onEdit(resume.id)} style={styles.actionButton}>
              <Ionicons name="pencil" size={18} color={theme.colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => onDelete(resume.id)} style={styles.actionButton}>
              <Ionicons name="trash" size={18} color={theme.colors.danger} />
            </TouchableOpacity>
          </View>
        }
      >
        {resume.summary && (
          <Text style={styles.summary} numberOfLines={2}>
            {resume.summary}
          </Text>
        )}
        <View style={styles.footer}>
          <Text style={styles.syncStatus}>
            {resume.isSynced ? '✓ Synced' : '◯ Pending'}
          </Text>
        </View>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: theme.spacing.md,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  actionButton: {
    padding: theme.spacing.sm,
  },
  summary: {
    ...theme.typography.styles.bodySmall,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.md,
  },
  footer: {
    marginTop: theme.spacing.md,
    paddingTop: theme.spacing.md,
    borderTopColor: theme.colors.divider,
    borderTopWidth: 1,
  },
  syncStatus: {
    ...theme.typography.styles.caption,
    color: theme.colors.textSecondary,
  },
});

export default ResumeCard;

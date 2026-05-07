/**
 * Application Card Component
 * Displays a job application in a list with status and actions
 */

import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Card from '../../../components/common/Card';
import StatusBadge from '../../../components/common/StatusBadge';
import { theme } from '../../../theme/theme';
import { Ionicons } from '@expo/vector-icons';
import { dateUtils } from '../../../utils/dateUtils';

const ApplicationCard = ({
  application,
  onPress,
  onEdit,
  onDelete,
  onStatusChange,
}) => {
  const handleMoreActions = () => {
    // This would typically open a menu
    onEdit?.();
  };

  return (
    <Pressable onPress={onPress}>
      <Card style={styles.container}>
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.company}>{application.company}</Text>
            <Text style={styles.role} numberOfLines={1}>
              {application.role}
            </Text>
          </View>
          <View style={styles.actions}>
            <StatusBadge status={application.status} />
            <Pressable
              onPress={handleMoreActions}
              style={styles.moreButton}
            >
              <Ionicons
                name="ellipsis-vertical"
                size={20}
                color={theme.colors.textSecondary}
              />
            </Pressable>
          </View>
        </View>

        <View style={styles.details}>
          <View style={styles.detailRow}>
            <Ionicons
              name="calendar-outline"
              size={14}
              color={theme.colors.textTertiary}
              style={styles.detailIcon}
            />
            <Text style={styles.detailText}>
              {dateUtils.formatDate(application.appliedDate)}
            </Text>
          </View>

          {application.resumeTitle && (
            <View style={styles.detailRow}>
              <Ionicons
                name="document-outline"
                size={14}
                color={theme.colors.textTertiary}
                style={styles.detailIcon}
              />
              <Text style={styles.detailText} numberOfLines={1}>
                {application.resumeTitle}
              </Text>
            </View>
          )}

          {application.notes && (
            <View style={styles.detailRow}>
              <Ionicons
                name="chatbubble-outline"
                size={14}
                color={theme.colors.textTertiary}
                style={styles.detailIcon}
              />
              <Text
                style={styles.detailText}
                numberOfLines={1}
              >
                {application.notes}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.footer}>
          <Text style={styles.timestamp}>
            {dateUtils.getRelativeTime(application.appliedDate)}
          </Text>
          <View style={styles.footerActions}>
            <Pressable
              onPress={() => onStatusChange?.(application.id)}
              style={styles.actionButton}
            >
              <Ionicons
                name="arrow-forward"
                size={16}
                color={theme.colors.primary}
              />
            </Pressable>
            <Pressable
              onPress={() => onDelete?.(application.id)}
              style={styles.actionButton}
            >
              <Ionicons
                name="trash-outline"
                size={16}
                color={theme.colors.danger}
              />
            </Pressable>
          </View>
        </View>
      </Card>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.md,
  },
  headerContent: {
    flex: 1,
    marginRight: theme.spacing.md,
  },
  company: {
    ...theme.typography.styles.body1,
    color: theme.colors.text,
    fontWeight: '700',
    marginBottom: theme.spacing.xs,
  },
  role: {
    ...theme.typography.styles.body2,
    color: theme.colors.textSecondary,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  moreButton: {
    padding: theme.spacing.sm,
  },
  details: {
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md,
    paddingBottom: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  detailIcon: {
    width: 16,
  },
  detailText: {
    ...theme.typography.styles.caption,
    color: theme.colors.textTertiary,
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timestamp: {
    ...theme.typography.styles.caption,
    color: theme.colors.textTertiary,
  },
  footerActions: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  actionButton: {
    padding: theme.spacing.sm,
  },
});

export default ApplicationCard;

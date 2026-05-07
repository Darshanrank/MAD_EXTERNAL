/**
 * Dashboard Screen
 * Main dashboard view with KPIs and analytics
 */

import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, FlatList } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import useApplications from '../../applications/hooks/useApplications';
import useResumes from '../../resumes/hooks/useResumes';
import ScreenContainer from '../../../components/layout/ScreenContainer';
import Card from '../../../components/common/Card';
import LoadingSpinner from '../../../components/common/LoadingSpinner';
import { theme } from '../../../theme/theme';
import { dateUtils } from '../../../utils/dateUtils';
import { APPLICATION_STATUS, getStatusColor } from '../../../constants/statusConstants';

const StatsCard = ({ title, value, icon, color }) => (
  <Card style={styles.statsCard}>
    <View style={styles.statsContent}>
      <View style={[styles.statsIcon, { backgroundColor: color }]}>
        {icon}
      </View>
      <View style={styles.statsText}>
        <Text style={styles.statsTitle}>{title}</Text>
        <Text style={styles.statsValue}>{value}</Text>
      </View>
    </View>
  </Card>
);

const RecentApplicationCard = ({ application }) => (
  <View style={styles.recentAppItem}>
    <View style={styles.recentAppContent}>
      <Text style={styles.recentAppCompany} numberOfLines={1}>
        {application.companyName}
      </Text>
      <Text style={styles.recentAppRole} numberOfLines={1}>
        {application.jobRole}
      </Text>
      <Text style={styles.recentAppDate}>
        Applied {dateUtils.getRelativeTime(application.dateApplied)}
      </Text>
    </View>
    <View
      style={[
        styles.recentAppStatus,
        { backgroundColor: getStatusColor(application.status) },
      ]}
    >
      <Text style={styles.recentAppStatusText}>
        {application.status}
      </Text>
    </View>
  </View>
);

const DashboardScreen = ({ navigation }) => {
  const { getDashboardStats, isLoading: statsLoading } = useApplications();
  const { resumes, isLoading: resumesLoading, loadResumes } = useResumes();
  const [stats, setStats] = useState(null);

  useFocusEffect(
    React.useCallback(() => {
      const loadData = async () => {
        try {
          const dashboardStats = await getDashboardStats();
          setStats(dashboardStats);
          await loadResumes();
        } catch (err) {
          console.error('Error loading dashboard data:', err);
        }
      };

      loadData();
    }, [getDashboardStats, loadResumes])
  );

  if (statsLoading || resumesLoading) {
    return <LoadingSpinner />;
  }

  const appliedCount = stats?.statusDistribution[APPLICATION_STATUS.APPLIED] || 0;
  const shortlistedCount = stats?.statusDistribution[APPLICATION_STATUS.SHORTLISTED] || 0;
  const interviewCount = stats?.statusDistribution[APPLICATION_STATUS.INTERVIEW_SCHEDULED] || 0;
  const selectedCount = stats?.statusDistribution[APPLICATION_STATUS.SELECTED] || 0;
  const rejectedCount = stats?.statusDistribution[APPLICATION_STATUS.REJECTED] || 0;

  return (
    <ScreenContainer scrollable={false} style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>Dashboard</Text>
          <Text style={styles.subGreeting}>Your job search at a glance</Text>
        </View>

        {/* Stats Overview */}
        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Overview</Text>
          <StatsCard
            title="Total Applications"
            value={stats?.total || 0}
            icon={<Ionicons name="briefcase" size={24} color={theme.colors.white} />}
            color={theme.colors.primary}
          />

          <StatsCard
            title="Resumes"
            value={resumes.length}
            icon={<Ionicons name="document" size={24} color={theme.colors.white} />}
            color={theme.colors.info}
          />
        </View>

        {/* Status Distribution */}
        <View style={styles.statusSection}>
          <Text style={styles.sectionTitle}>Application Status</Text>

          <View style={styles.statusGrid}>
            <Card style={styles.statusItem}>
              <Text style={[styles.statusLabel, { color: getStatusColor(APPLICATION_STATUS.APPLIED) }]}>
                Applied
              </Text>
              <Text style={styles.statusCount}>{appliedCount}</Text>
            </Card>

            <Card style={styles.statusItem}>
              <Text style={[styles.statusLabel, { color: getStatusColor(APPLICATION_STATUS.SHORTLISTED) }]}>
                Shortlisted
              </Text>
              <Text style={styles.statusCount}>{shortlistedCount}</Text>
            </Card>

            <Card style={styles.statusItem}>
              <Text style={[styles.statusLabel, { color: getStatusColor(APPLICATION_STATUS.INTERVIEW_SCHEDULED) }]}>
                Interview
              </Text>
              <Text style={styles.statusCount}>{interviewCount}</Text>
            </Card>

            <Card style={styles.statusItem}>
              <Text style={[styles.statusLabel, { color: getStatusColor(APPLICATION_STATUS.SELECTED) }]}>
                Selected
              </Text>
              <Text style={styles.statusCount}>{selectedCount}</Text>
            </Card>

            <Card style={styles.statusItem}>
              <Text style={[styles.statusLabel, { color: getStatusColor(APPLICATION_STATUS.REJECTED) }]}>
                Rejected
              </Text>
              <Text style={styles.statusCount}>{rejectedCount}</Text>
            </Card>
          </View>
        </View>

        {/* Recent Applications */}
        {stats?.recent && stats.recent.length > 0 && (
          <View style={styles.recentSection}>
            <Text style={styles.sectionTitle}>Recent Applications</Text>
            <Card style={styles.recentCard}>
              <FlatList
                data={stats.recent}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <RecentApplicationCard application={item} />
                )}
                scrollEnabled={false}
              />
            </Card>
          </View>
        )}

        <View style={styles.spacer} />
      </ScrollView>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.lg,
  },
  greeting: {
    ...theme.typography.styles.h2,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  subGreeting: {
    ...theme.typography.styles.bodySmall,
    color: theme.colors.textSecondary,
  },
  statsSection: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    ...theme.typography.styles.h5,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  statsCard: {
    marginBottom: theme.spacing.md,
  },
  statsContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statsIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  statsText: {
    flex: 1,
  },
  statsTitle: {
    ...theme.typography.styles.bodySmall,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
  },
  statsValue: {
    ...theme.typography.styles.h3,
    color: theme.colors.text,
  },
  statusSection: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  },
  statusGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.md,
    justifyContent: 'space-between',
  },
  statusItem: {
    width: '48%',
    paddingVertical: theme.spacing.lg,
    alignItems: 'center',
  },
  statusLabel: {
    ...theme.typography.styles.labelRegular,
    marginBottom: theme.spacing.xs,
    fontWeight: '600',
  },
  statusCount: {
    ...theme.typography.styles.h2,
    color: theme.colors.text,
  },
  recentSection: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  },
  recentCard: {
    paddingVertical: 0,
    paddingHorizontal: 0,
    overflow: 'hidden',
  },
  recentAppItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderBottomColor: theme.colors.divider,
    borderBottomWidth: 1,
  },
  recentAppContent: {
    flex: 1,
    marginRight: theme.spacing.md,
  },
  recentAppCompany: {
    ...theme.typography.styles.h6,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  recentAppRole: {
    ...theme.typography.styles.bodySmall,
    color: theme.colors.textSecondary,
  },
  recentAppDate: {
    ...theme.typography.styles.caption,
    color: theme.colors.textTertiary,
    marginTop: theme.spacing.xs,
  },
  recentAppStatus: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.full,
  },
  recentAppStatusText: {
    ...theme.typography.styles.caption,
    color: theme.colors.white,
    fontWeight: '600',
  },
  spacer: {
    height: theme.spacing.xxl,
  },
});

export default DashboardScreen;

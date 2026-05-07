/**
 * Reusable Card Component
 * Container with optional title, icon, and action button
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../../theme/theme';

const Card = ({
  title,
  subtitle,
  children,
  onPress,
  style = {},
  headerStyle = {},
  bodyStyle = {},
  icon = null,
  action = null,
  elevated = false,
  ...props
}) => {
  const containerStyle = elevated ? theme.shadows.card : styles.baseShadow;

  return (
    <View
      style={[
        styles.card,
        containerStyle,
        style,
      ]}
      {...props}
    >
      {(title || icon || action) && (
        <View style={[styles.header, headerStyle]}>
          {icon && (
            <View style={styles.iconContainer}>
              {icon}
            </View>
          )}
          <View style={styles.titleContainer}>
            {title && (
              <Text style={styles.title} numberOfLines={1}>
                {title}
              </Text>
            )}
            {subtitle && (
              <Text style={styles.subtitle} numberOfLines={1}>
                {subtitle}
              </Text>
            )}
          </View>
          {action && (
            <View style={styles.actionContainer}>
              {action}
            </View>
          )}
        </View>
      )}
      <View style={[styles.body, bodyStyle]}>
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
  },
  baseShadow: {
    ...theme.shadows.card,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
    borderBottomColor: theme.colors.divider,
    borderBottomWidth: 1,
  },
  iconContainer: {
    marginRight: theme.spacing.md,
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    ...theme.typography.styles.h5,
    color: theme.colors.text,
  },
  subtitle: {
    ...theme.typography.styles.bodySmall,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs,
  },
  actionContainer: {
    marginLeft: theme.spacing.md,
  },
  body: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
  },
});

export default Card;

/**
 * Root Navigation Stack
 * Sets up tab-based navigation structure
 */

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme/theme';
import { SCREENS } from './navigationConstants';

import DashboardScreen from '../modules/dashboard/screens/DashboardScreen';
import ResumeListScreen from '../modules/resumes/screens/ResumeListScreen';
import CreateResumeScreen from '../modules/resumes/screens/CreateResumeScreen';
import EditResumeScreen from '../modules/resumes/screens/EditResumeScreen';
import ResumeDetailScreen from '../modules/resumes/screens/ResumeDetailScreen';
import ApplicationsListScreen from '../modules/applications/screens/ApplicationsListScreen';
import ApplicationDetailScreen from '../modules/applications/screens/ApplicationDetailScreen';
import CreateApplicationScreen from '../modules/applications/screens/CreateApplicationScreen';
import EditApplicationScreen from '../modules/applications/screens/EditApplicationScreen';
import SearchScreen from '../modules/search/screens/SearchScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

/**
 * Resumes Stack Navigator
 */
const ResumesStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.primary,
        },
        headerTintColor: theme.colors.white,
        headerTitleStyle: {
          fontWeight: '600',
        },
      }}
    >
      <Stack.Screen
        name={SCREENS.RESUME_LIST}
        component={ResumeListScreen}
        options={{
          title: 'My Resumes',
          headerShown: true,
        }}
      />
      <Stack.Screen
        name={SCREENS.CREATE_RESUME}
        component={CreateResumeScreen}
        options={{
          title: 'Create Resume',
          headerShown: true,
        }}
      />
      <Stack.Screen
        name={SCREENS.EDIT_RESUME}
        component={EditResumeScreen}
        options={{
          title: 'Edit Resume',
          headerShown: true,
        }}
      />
      <Stack.Screen
        name={SCREENS.RESUME_DETAIL}
        component={ResumeDetailScreen}
        options={{
          title: 'Resume Details',
          headerShown: true,
        }}
      />
    </Stack.Navigator>
  );
};

/**
 * Applications Stack Navigator
 */
const ApplicationsStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.primary,
        },
        headerTintColor: theme.colors.white,
        headerTitleStyle: {
          fontWeight: '600',
        },
      }}
    >
      <Stack.Screen
        name={SCREENS.APPLICATION_LIST}
        component={ApplicationsListScreen}
        options={{
          title: 'Applications',
          headerShown: true,
        }}
      />
      <Stack.Screen
        name={SCREENS.APPLICATION_DETAIL}
        component={ApplicationDetailScreen}
        options={{
          title: 'Application Details',
          headerShown: true,
        }}
      />
      <Stack.Screen
        name={SCREENS.CREATE_APPLICATION}
        component={CreateApplicationScreen}
        options={{
          title: 'Add Application',
          headerShown: true,
        }}
      />
      <Stack.Screen
        name={SCREENS.EDIT_APPLICATION}
        component={EditApplicationScreen}
        options={{
          title: 'Edit Application',
          headerShown: true,
        }}
      />
    </Stack.Navigator>
  );
};

/**
 * Root Tab Navigator
 */
export const RootNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === SCREENS.DASHBOARD) {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === SCREENS.RESUMES) {
            iconName = focused ? 'document' : 'document-outline';
          } else if (route.name === SCREENS.APPLICATIONS) {
            iconName = focused ? 'briefcase' : 'briefcase-outline';
          } else if (route.name === SCREENS.SEARCH) {
            iconName = focused ? 'search' : 'search-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.gray400,
        tabBarStyle: {
          backgroundColor: theme.colors.white,
          borderTopColor: theme.colors.border,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
        },
      })}
    >
      <Tab.Screen
        name={SCREENS.DASHBOARD}
        component={DashboardScreen}
        options={{
          title: 'Dashboard',
        }}
      />
      <Tab.Screen
        name={SCREENS.RESUMES}
        component={ResumesStack}
        options={{
          title: 'Resumes',
          headerShown: false,
        }}
      />
      <Tab.Screen
        name={SCREENS.APPLICATIONS}
        component={ApplicationsStack}
        options={{
          title: 'Applications',
          headerShown: false,
        }}
      />
      <Tab.Screen
        name={SCREENS.SEARCH}
        component={SearchScreen}
        options={{
          title: 'Search',
        }}
      />
    </Tab.Navigator>
  );
};

export default RootNavigator;

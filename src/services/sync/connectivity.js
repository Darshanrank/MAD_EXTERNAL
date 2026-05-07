/**
 * Connectivity Service
 * Detects network changes and manages offline state
 */

import NetInfo from '@react-native-community/netinfo';
import { useSyncStore } from '../../store/sync.store';

let unsubscribe = null;

/**
 * Initialize connectivity monitoring
 */
export const initializeConnectivity = async () => {
  try {
    // Get initial state
    const state = await NetInfo.fetch();
    updateConnectivityState(state);

    // Subscribe to changes
    unsubscribe = NetInfo.addEventListener((state) => {
      updateConnectivityState(state);
    });
  } catch (error) {
    console.error('Error initializing connectivity:', error);
  }
};

/**
 * Update connectivity state in store
 */
const updateConnectivityState = (state) => {
  const isOnline = state.isConnected && state.isInternetReachable !== false;
  useSyncStore.setState({ isOnline });

  if (isOnline) {
    console.log('App is online');
  } else {
    console.log('App is offline');
  }
};

/**
 * Get current connectivity state
 */
export const getConnectivityState = async () => {
  try {
    return await NetInfo.fetch();
  } catch (error) {
    console.error('Error getting connectivity state:', error);
    return { isConnected: false, isInternetReachable: false };
  }
};

/**
 * Check if device is online
 */
export const isOnline = async () => {
  const state = await getConnectivityState();
  return state.isConnected && state.isInternetReachable !== false;
};

/**
 * Cleanup connectivity monitoring
 */
export const cleanup = () => {
  if (unsubscribe) {
    unsubscribe();
  }
};

export const connectivityService = {
  initialize: initializeConnectivity,
  getState: getConnectivityState,
  isOnline,
  cleanup,
};

export default connectivityService;

/**
 * AsyncStorage Abstraction
 * Lightweight key-value storage for preferences and small data
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../../constants/appConstants';

export const asyncStorageService = {
  /**
   * Set a value
   */
  setItem: async (key, value) => {
    try {
      const serialized = typeof value === 'string' ? value : JSON.stringify(value);
      await AsyncStorage.setItem(key, serialized);
    } catch (error) {
      console.error(`Error setting ${key}:`, error);
      throw error;
    }
  },

  /**
   * Get a value
   */
  getItem: async (key, parseJSON = true) => {
    try {
      const value = await AsyncStorage.getItem(key);
      if (!value) return null;
      return parseJSON ? JSON.parse(value) : value;
    } catch (error) {
      console.error(`Error getting ${key}:`, error);
      return null;
    }
  },

  /**
   * Remove a value
   */
  removeItem: async (key) => {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing ${key}:`, error);
      throw error;
    }
  },

  /**
   * Clear all items (use with caution!)
   */
  clear: async () => {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error('Error clearing AsyncStorage:', error);
      throw error;
    }
  },

  /**
   * Get all keys
   */
  getAllKeys: async () => {
    try {
      return await AsyncStorage.getAllKeys();
    } catch (error) {
      console.error('Error getting all keys:', error);
      return [];
    }
  },

  /**
   * Get multiple items
   */
  multiGet: async (keys) => {
    try {
      return await AsyncStorage.multiGet(keys);
    } catch (error) {
      console.error('Error getting multiple items:', error);
      return [];
    }
  },

  /**
   * Set multiple items
   */
  multiSet: async (items) => {
    try {
      const serialized = items.map(([key, value]) => [
        key,
        typeof value === 'string' ? value : JSON.stringify(value),
      ]);
      await AsyncStorage.multiSet(serialized);
    } catch (error) {
      console.error('Error setting multiple items:', error);
      throw error;
    }
  },

  // Convenience methods for common storage keys
  setSyncQueue: async (queue) =>
    asyncStorageService.setItem(STORAGE_KEYS.SYNC_QUEUE, queue),
  getSyncQueue: async () =>
    asyncStorageService.getItem(STORAGE_KEYS.SYNC_QUEUE),
  setLastSync: async (timestamp) =>
    asyncStorageService.setItem(STORAGE_KEYS.LAST_SYNC, timestamp),
  getLastSync: async () =>
    asyncStorageService.getItem(STORAGE_KEYS.LAST_SYNC),
  setUserPreferences: async (preferences) =>
    asyncStorageService.setItem(STORAGE_KEYS.USER_PREFERENCES, preferences),
  getUserPreferences: async () =>
    asyncStorageService.getItem(STORAGE_KEYS.USER_PREFERENCES),
};

export default asyncStorageService;

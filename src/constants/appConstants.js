/**
 * App Constants
 * Global application-level constants
 */

export const APP_NAME = 'Smart Resume Builder';
export const APP_VERSION = '1.0.0';

export const DATABASE_NAME = 'resume_tracker.db';
export const DATABASE_VERSION = 1;

// API Configuration
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';
export const API_TIMEOUT = 10000;

// Storage Keys
export const STORAGE_KEYS = {
  SYNC_QUEUE: '@sync_queue',
  LAST_SYNC: '@last_sync',
  USER_PREFERENCES: '@user_preferences',
  DRAFT_RESUME: '@draft_resume',
  DRAFT_APPLICATION: '@draft_application',
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  INITIAL_PAGE: 1,
};

// Sync Configuration
export const SYNC_CONFIG = {
  AUTO_SYNC_INTERVAL: 30000, // 30 seconds
  MAX_RETRIES: 3,
  RETRY_DELAY: 5000,
};

// UI Configuration
export const UI_CONFIG = {
  TOAST_DURATION: 3000,
  MODAL_ANIMATION_DURATION: 300,
};

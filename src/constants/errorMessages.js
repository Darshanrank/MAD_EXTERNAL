/**
 * Error Messages
 * Centralized error messages for consistency
 */

export const ERROR_MESSAGES = {
  // General
  SOMETHING_WENT_WRONG: 'Something went wrong. Please try again.',
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'You are not authorized to perform this action.',
  NOT_FOUND: 'The requested resource was not found.',

  // Resume errors
  RESUME_CREATION_FAILED: 'Failed to create resume. Please try again.',
  RESUME_UPDATE_FAILED: 'Failed to update resume. Please try again.',
  RESUME_DELETE_FAILED: 'Failed to delete resume. Please try again.',
  RESUME_NOT_FOUND: 'Resume not found.',
  RESUME_ALREADY_EXISTS: 'A resume with this name already exists.',
  INVALID_RESUME_DATA: 'Invalid resume data. Please check your input.',

  // Application errors
  APPLICATION_CREATION_FAILED: 'Failed to create application. Please try again.',
  APPLICATION_UPDATE_FAILED: 'Failed to update application. Please try again.',
  APPLICATION_DELETE_FAILED: 'Failed to delete application. Please try again.',
  APPLICATION_NOT_FOUND: 'Application not found.',
  INVALID_APPLICATION_DATA: 'Invalid application data. Please check your input.',

  // Validation errors
  REQUIRED_FIELD: 'This field is required.',
  INVALID_EMAIL: 'Please enter a valid email address.',
  INVALID_URL: 'Please enter a valid URL.',
  INVALID_PHONE: 'Please enter a valid phone number.',
  INVALID_DATE: 'Please enter a valid date.',
  MIN_LENGTH: (min) => `Minimum length is ${min} characters.`,
  MAX_LENGTH: (max) => `Maximum length is ${max} characters.`,

  // Database errors
  DATABASE_ERROR: 'Database error. Please try again.',
  DATABASE_TRANSACTION_FAILED: 'Database transaction failed.',

  // Sync errors
  SYNC_FAILED: 'Sync failed. Your changes will be saved locally.',
  OFFLINE_MODE: 'You are offline. Changes will sync when connection is restored.',
};

export const SUCCESS_MESSAGES = {
  RESUME_CREATED: 'Resume created successfully.',
  RESUME_UPDATED: 'Resume updated successfully.',
  RESUME_DELETED: 'Resume deleted successfully.',
  APPLICATION_CREATED: 'Application created successfully.',
  APPLICATION_UPDATED: 'Application updated successfully.',
  APPLICATION_DELETED: 'Application deleted successfully.',
  STATUS_UPDATED: 'Status updated successfully.',
  SYNC_COMPLETED: 'Changes synced successfully.',
};

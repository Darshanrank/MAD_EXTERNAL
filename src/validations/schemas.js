/**
 * Validation Schemas
 * Yup schemas for all entities in the application
 */

import * as yup from 'yup';

/**
 * Resume validation schema
 */
export const resumeValidationSchema = yup.object().shape({
  title: yup
    .string()
    .required('Resume title is required')
    .min(3, 'Title must be at least 3 characters')
    .max(100, 'Title must be at most 100 characters'),
  summary: yup
    .string()
    .max(1000, 'Summary must be at most 1000 characters'),
});

/**
 * Education validation schema
 */
export const educationValidationSchema = yup.object().shape({
  institution: yup
    .string()
    .required('Institution name is required')
    .min(2, 'Institution name must be at least 2 characters'),
  degree: yup
    .string()
    .required('Degree is required'),
  field: yup
    .string(),
  startDate: yup
    .string()
    .required('Start date is required'),
  endDate: yup
    .string(),
});

/**
 * Experience validation schema
 */
export const experienceValidationSchema = yup.object().shape({
  company: yup
    .string()
    .required('Company name is required')
    .min(2, 'Company name must be at least 2 characters'),
  position: yup
    .string()
    .required('Job position is required')
    .min(2, 'Position must be at least 2 characters'),
  startDate: yup
    .string()
    .required('Start date is required'),
  endDate: yup
    .string(),
  description: yup
    .string()
    .max(1000, 'Description must be at most 1000 characters'),
});

/**
 * Skill validation schema
 */
export const skillValidationSchema = yup.object().shape({
  name: yup
    .string()
    .required('Skill name is required')
    .min(2, 'Skill name must be at least 2 characters')
    .max(50, 'Skill name must be at most 50 characters'),
  level: yup
    .string()
    .oneOf(['Beginner', 'Intermediate', 'Advanced', 'Expert']),
});

/**
 * Application validation schema
 */
export const applicationValidationSchema = yup.object().shape({
  companyName: yup
    .string()
    .required('Company name is required')
    .min(2, 'Company name must be at least 2 characters')
    .max(100, 'Company name must be at most 100 characters'),
  jobRole: yup
    .string()
    .required('Job role is required')
    .min(2, 'Job role must be at least 2 characters')
    .max(100, 'Job role must be at most 100 characters'),
  resumeId: yup
    .string()
    .required('Resume is required'),
  dateApplied: yup
    .string()
    .required('Application date is required'),
  status: yup
    .string()
    .oneOf(['Applied', 'Shortlisted', 'Interview Scheduled', 'Selected', 'Rejected']),
  notes: yup
    .string()
    .max(1000, 'Notes must be at most 1000 characters'),
});

/**
 * Application status update validation
 */
export const applicationStatusUpdateSchema = yup.object().shape({
  status: yup
    .string()
    .required('Status is required')
    .oneOf(['Applied', 'Shortlisted', 'Interview Scheduled', 'Selected', 'Rejected']),
  notes: yup
    .string()
    .max(500, 'Notes must be at most 500 characters'),
});

/**
 * Search/filter validation
 */
export const searchValidationSchema = yup.object().shape({
  query: yup
    .string()
    .max(100, 'Search query must be at most 100 characters'),
  status: yup
    .string(),
  dateFrom: yup
    .string(),
  dateTo: yup
    .string(),
});

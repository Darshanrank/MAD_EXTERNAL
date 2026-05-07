/**
 * Application Module Validation Schemas
 */

import * as yup from 'yup';

export const applicationFormSchema = yup.object().shape({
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
  notes: yup
    .string()
    .max(1000, 'Notes must be at most 1000 characters'),
});

export const applicationStatusSchema = yup.object().shape({
  status: yup
    .string()
    .required('Status is required')
    .oneOf(['Applied', 'Shortlisted', 'Interview Scheduled', 'Selected', 'Rejected']),
  notes: yup
    .string()
    .max(500, 'Notes must be at most 500 characters'),
});

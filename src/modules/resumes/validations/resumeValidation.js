/**
 * Resume Module Validation Schemas
 */

import * as yup from 'yup';

export const resumeFormSchema = yup.object().shape({
  title: yup
    .string()
    .required('Resume title is required')
    .min(3, 'Title must be at least 3 characters')
    .max(100, 'Title must be at most 100 characters'),
  summary: yup
    .string()
    .max(1000, 'Summary must be at most 1000 characters'),
});

export const educationFormSchema = yup.object().shape({
  institution: yup
    .string()
    .required('Institution name is required')
    .min(2, 'Institution name must be at least 2 characters'),
  degree: yup
    .string()
    .required('Degree is required')
    .min(2, 'Degree must be at least 2 characters'),
  field: yup
    .string()
    .max(100, 'Field must be at most 100 characters'),
  startDate: yup
    .string()
    .required('Start date is required'),
  endDate: yup
    .string(),
  description: yup
    .string()
    .max(1000, 'Description must be at most 1000 characters'),
});

export const experienceFormSchema = yup.object().shape({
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

export const skillFormSchema = yup.object().shape({
  name: yup
    .string()
    .required('Skill name is required')
    .min(2, 'Skill name must be at least 2 characters')
    .max(50, 'Skill name must be at most 50 characters'),
  level: yup
    .string()
    .oneOf(['Beginner', 'Intermediate', 'Advanced', 'Expert'], 'Invalid skill level'),
});

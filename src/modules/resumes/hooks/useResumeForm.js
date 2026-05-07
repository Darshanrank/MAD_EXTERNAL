/**
 * useResumeForm Hook
 * Manage resume form state and validation
 */

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { resumeFormSchema } from '../validations/resumeValidation';

export const useResumeForm = (initialData = null) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm({
    resolver: yupResolver(resumeFormSchema),
    mode: 'onBlur',
    defaultValues: initialData || {
      title: '',
      summary: '',
    },
  });

  const formData = watch();

  const [sections, setSections] = useState({
    education: [],
    experience: [],
    skills: [],
  });

  const addEducation = (education) => {
    setSections((prev) => ({
      ...prev,
      education: [...prev.education, { ...education, id: Date.now() }],
    }));
  };

  const removeEducation = (educationId) => {
    setSections((prev) => ({
      ...prev,
      education: prev.education.filter((e) => e.id !== educationId),
    }));
  };

  const addExperience = (experience) => {
    setSections((prev) => ({
      ...prev,
      experience: [...prev.experience, { ...experience, id: Date.now() }],
    }));
  };

  const removeExperience = (experienceId) => {
    setSections((prev) => ({
      ...prev,
      experience: prev.experience.filter((e) => e.id !== experienceId),
    }));
  };

  const addSkill = (skill) => {
    setSections((prev) => ({
      ...prev,
      skills: [...prev.skills, { ...skill, id: Date.now() }],
    }));
  };

  const removeSkill = (skillId) => {
    setSections((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s.id !== skillId),
    }));
  };

  return {
    control,
    handleSubmit,
    errors,
    reset,
    formData,
    sections,
    addEducation,
    removeEducation,
    addExperience,
    removeExperience,
    addSkill,
    removeSkill,
  };
};

export default useResumeForm;

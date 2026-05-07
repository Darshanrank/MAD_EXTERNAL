/**
 * useResumes Hook
 * Manage resume list and operations
 */

import { useState, useCallback } from 'react';
import { useResumesStore } from '../../../store/resumes.store';
import resumeStorageService from '../services/resumeStorage';
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from '../../../constants/errorMessages';

export const useResumes = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const store = useResumesStore();

  // Load all resumes
  const loadResumes = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const resumes = await resumeStorageService.getAllResumes();
      store.setResumes(resumes);
      return resumes;
    } catch (err) {
      const errorMessage = err.message || ERROR_MESSAGES.SOMETHING_WENT_WRONG;
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [store]);

  // Create new resume
  const createResume = useCallback(async (resumeData) => {
    setIsLoading(true);
    setError(null);

    try {
      const newResume = await resumeStorageService.createResume(resumeData);
      store.addResume(newResume);
      return newResume;
    } catch (err) {
      const errorMessage = err.message || ERROR_MESSAGES.RESUME_CREATION_FAILED;
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [store]);

  // Get resume details
  const getResumeDetails = useCallback(async (resumeId) => {
    setIsLoading(true);
    setError(null);

    try {
      const resume = await resumeStorageService.getResumeById(resumeId);
      if (resume) {
        store.setSelectedResumeId(resumeId);
      }
      return resume;
    } catch (err) {
      const errorMessage = err.message || ERROR_MESSAGES.RESUME_NOT_FOUND;
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [store]);

  // Update resume
  const updateResume = useCallback(async (resumeId, updates) => {
    setIsLoading(true);
    setError(null);

    try {
      const updated = await resumeStorageService.updateResume(resumeId, updates);
      store.updateResume(resumeId, updated);
      return updated;
    } catch (err) {
      const errorMessage = err.message || ERROR_MESSAGES.RESUME_UPDATE_FAILED;
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [store]);

  // Delete resume
  const deleteResume = useCallback(async (resumeId) => {
    setIsLoading(true);
    setError(null);

    try {
      await resumeStorageService.deleteResume(resumeId);
      store.deleteResume(resumeId);
    } catch (err) {
      const errorMessage = err.message || ERROR_MESSAGES.RESUME_DELETE_FAILED;
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [store]);

  // Search resumes
  const searchResumes = useCallback(async (query) => {
    setIsLoading(true);
    setError(null);

    try {
      const results = await resumeStorageService.searchResumes(query);
      return results;
    } catch (err) {
      const errorMessage = err.message || ERROR_MESSAGES.SOMETHING_WENT_WRONG;
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    resumes: store.resumes,
    selectedResumeId: store.selectedResumeId,
    isLoading,
    error,
    loadResumes,
    createResume,
    getResumeDetails,
    updateResume,
    deleteResume,
    searchResumes,
    clearError: () => setError(null),
  };
};

export default useResumes;

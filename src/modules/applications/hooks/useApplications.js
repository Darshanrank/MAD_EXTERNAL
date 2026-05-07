/**
 * useApplications Hook
 * Manage application list and operations
 */

import { useState, useCallback } from 'react';
import { useApplicationsStore } from '../../../store/applications.store';
import applicationStorageService from '../services/applicationStorage';
import { ERROR_MESSAGES } from '../../../constants/errorMessages';

export const useApplications = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const store = useApplicationsStore();

  const loadApplications = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const applications = await applicationStorageService.getAllApplications();
      store.setApplications(applications);
      return applications;
    } catch (err) {
      const errorMessage = err.message || ERROR_MESSAGES.SOMETHING_WENT_WRONG;
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [store]);

  const createApplication = useCallback(async (applicationData) => {
    setIsLoading(true);
    setError(null);

    try {
      const newApplication = await applicationStorageService.createApplication(applicationData);
      store.addApplication(newApplication);
      return newApplication;
    } catch (err) {
      const errorMessage = err.message || ERROR_MESSAGES.APPLICATION_CREATION_FAILED;
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [store]);

  const getApplicationDetails = useCallback(async (applicationId) => {
    setIsLoading(true);
    setError(null);

    try {
      const application = await applicationStorageService.getApplicationById(applicationId);
      if (application) {
        store.setSelectedApplicationId(applicationId);
      }
      return application;
    } catch (err) {
      const errorMessage = err.message || ERROR_MESSAGES.APPLICATION_NOT_FOUND;
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [store]);

  const updateApplication = useCallback(async (applicationId, updates) => {
    setIsLoading(true);
    setError(null);

    try {
      const updated = await applicationStorageService.updateApplication(applicationId, updates);
      store.updateApplication(applicationId, updated);
      return updated;
    } catch (err) {
      const errorMessage = err.message || ERROR_MESSAGES.APPLICATION_UPDATE_FAILED;
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [store]);

  const updateStatus = useCallback(async (applicationId, newStatus, notes = null) => {
    setIsLoading(true);
    setError(null);

    try {
      const updated = await applicationStorageService.updateApplicationStatus(
        applicationId,
        newStatus,
        notes
      );
      store.updateApplication(applicationId, updated);
      return updated;
    } catch (err) {
      const errorMessage = err.message || ERROR_MESSAGES.SOMETHING_WENT_WRONG;
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [store]);

  const deleteApplication = useCallback(async (applicationId) => {
    setIsLoading(true);
    setError(null);

    try {
      await applicationStorageService.deleteApplication(applicationId);
      store.deleteApplication(applicationId);
    } catch (err) {
      const errorMessage = err.message || ERROR_MESSAGES.APPLICATION_DELETE_FAILED;
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [store]);

  const searchApplications = useCallback(async (query) => {
    setIsLoading(true);
    setError(null);

    try {
      const results = await applicationStorageService.searchApplications(query);
      return results;
    } catch (err) {
      const errorMessage = err.message || ERROR_MESSAGES.SOMETHING_WENT_WRONG;
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const filterApplications = useCallback(async (filters) => {
    setIsLoading(true);
    setError(null);

    try {
      const results = await applicationStorageService.filterApplications(filters);
      return results;
    } catch (err) {
      const errorMessage = err.message || ERROR_MESSAGES.SOMETHING_WENT_WRONG;
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getDashboardStats = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const stats = await applicationStorageService.getDashboardStats();
      return stats;
    } catch (err) {
      const errorMessage = err.message || ERROR_MESSAGES.SOMETHING_WENT_WRONG;
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    applications: store.applications,
    selectedApplicationId: store.selectedApplicationId,
    filters: store.filters,
    isLoading,
    error,
    loadApplications,
    createApplication,
    getApplicationDetails,
    updateApplication,
    updateStatus,
    deleteApplication,
    searchApplications,
    filterApplications,
    getDashboardStats,
    setFilters: store.setFilters,
    setFilter: store.setFilter,
    clearFilters: store.clearFilters,
    clearError: () => setError(null),
  };
};

export default useApplications;

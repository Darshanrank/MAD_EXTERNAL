/**
 * Applications Store
 * Manages application list and detail state
 */

import { create } from 'zustand';

export const useApplicationsStore = create((set) => ({
  // Applications list
  applications: [],
  setApplications: (applications) => set({ applications }),
  addApplication: (application) =>
    set((state) => ({
      applications: [application, ...state.applications],
    })),
  updateApplication: (id, updates) =>
    set((state) => ({
      applications: state.applications.map((app) =>
        app.id === id ? { ...app, ...updates } : app
      ),
    })),
  deleteApplication: (id) =>
    set((state) => ({
      applications: state.applications.filter((app) => app.id !== id),
    })),

  // Selected application
  selectedApplicationId: null,
  setSelectedApplicationId: (id) => set({ selectedApplicationId: id }),

  // Filters
  filters: {
    status: null,
    searchQuery: '',
    dateFrom: null,
    dateTo: null,
  },
  setFilters: (filters) => set({ filters }),
  setFilter: (key, value) =>
    set((state) => ({
      filters: { ...state.filters, [key]: value },
    })),
  clearFilters: () =>
    set({
      filters: {
        status: null,
        searchQuery: '',
        dateFrom: null,
        dateTo: null,
      },
    }),

  // Loading state
  isLoading: false,
  setIsLoading: (isLoading) => set({ isLoading }),

  // Error state
  error: null,
  setError: (error) => set({ error }),
  clearError: () => set({ error: null }),
}));

export default useApplicationsStore;

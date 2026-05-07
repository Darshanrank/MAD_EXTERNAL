/**
 * Resumes Store
 * Manages resume list and detail state
 */

import { create } from 'zustand';

export const useResumesStore = create((set) => ({
  // Resume list
  resumes: [],
  setResumes: (resumes) => set({ resumes }),
  addResume: (resume) =>
    set((state) => ({
      resumes: [resume, ...state.resumes],
    })),
  updateResume: (id, updates) =>
    set((state) => ({
      resumes: state.resumes.map((r) =>
        r.id === id ? { ...r, ...updates } : r
      ),
    })),
  deleteResume: (id) =>
    set((state) => ({
      resumes: state.resumes.filter((r) => r.id !== id),
    })),

  // Selected resume
  selectedResumeId: null,
  setSelectedResumeId: (id) => set({ selectedResumeId: id }),

  // Loading state
  isLoading: false,
  setIsLoading: (isLoading) => set({ isLoading }),

  // Error state
  error: null,
  setError: (error) => set({ error }),
  clearError: () => set({ error: null }),
}));

export default useResumesStore;

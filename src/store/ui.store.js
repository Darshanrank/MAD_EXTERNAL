/**
 * UI Store
 * Manages global UI state (loading, modals, notifications)
 */

import { create } from 'zustand';

export const useUIStore = create((set) => ({
  // Loading states
  isLoading: false,
  setIsLoading: (isLoading) => set({ isLoading }),

  // Modal state
  activeModal: null,
  setActiveModal: (activeModal) => set({ activeModal }),
  closeModal: () => set({ activeModal: null }),

  // Notification/Toast state
  notification: null,
  showNotification: (notification) => set({ notification }),
  clearNotification: () => set({ notification: null }),

  // Error state
  error: null,
  setError: (error) => set({ error }),
  clearError: () => set({ error: null }),

  // Generic UI flags
  flags: {},
  setFlag: (key, value) => set((state) => ({
    flags: { ...state.flags, [key]: value },
  })),
  clearFlag: (key) => set((state) => ({
    flags: { ...state.flags, [key]: undefined },
  })),
}));

export default useUIStore;

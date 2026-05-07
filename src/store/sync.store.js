/**
 * Sync Store
 * Manages offline sync queue and sync state
 */

import { create } from 'zustand';

export const useSyncStore = create((set) => ({
  // Sync state
  isSyncing: false,
  setIsSyncing: (isSyncing) => set({ isSyncing }),

  // Connection state
  isOnline: true,
  setIsOnline: (isOnline) => set({ isOnline }),

  // Pending operations queue
  pendingOperations: [],
  addPendingOperation: (operation) =>
    set((state) => ({
      pendingOperations: [...state.pendingOperations, operation],
    })),
  removePendingOperation: (operationId) =>
    set((state) => ({
      pendingOperations: state.pendingOperations.filter(
        (op) => op.id !== operationId
      ),
    })),
  clearPendingOperations: () => set({ pendingOperations: [] }),

  // Last sync timestamp
  lastSyncTime: null,
  setLastSyncTime: (timestamp) => set({ lastSyncTime: timestamp }),

  // Sync errors
  syncErrors: {},
  setSyncError: (key, error) =>
    set((state) => ({
      syncErrors: { ...state.syncErrors, [key]: error },
    })),
  clearSyncError: (key) =>
    set((state) => ({
      syncErrors: { ...state.syncErrors, [key]: null },
    })),
}));

export default useSyncStore;

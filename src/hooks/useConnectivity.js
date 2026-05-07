/**
 * useConnectivity Hook
 * Subscribe to connectivity changes
 */

import { useEffect, useState } from 'react';
import { useSyncStore } from '../store/sync.store';

export const useConnectivity = () => {
  const isOnline = useSyncStore((state) => state.isOnline);
  const [, setUnsubscribed] = useState(false);

  useEffect(() => {
    return () => {
      setUnsubscribed(true);
    };
  }, []);

  return {
    isOnline,
    isOffline: !isOnline,
  };
};

export default useConnectivity;

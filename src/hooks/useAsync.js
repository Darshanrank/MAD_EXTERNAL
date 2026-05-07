/**
 * useAsync Hook
 * Generic hook for handling async operations
 */

import { useState, useCallback, useEffect } from 'react';

export const useAsync = (asyncFunction, immediate = true) => {
  const [status, setStatus] = useState('idle');
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const execute = useCallback(async (...args) => {
    setStatus('pending');
    setIsLoading(true);
    setData(null);
    setError(null);

    try {
      const response = await asyncFunction(...args);
      setStatus('success');
      setData(response);
      return response;
    } catch (err) {
      setStatus('error');
      setError(err.message || 'An error occurred');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [asyncFunction]);

  useEffect(() => {
    if (immediate) {
      execute();
    }
  }, [execute, immediate]);

  return {
    execute,
    status,
    data,
    error,
    isLoading,
    isIdle: status === 'idle',
    isPending: status === 'pending',
    isSuccess: status === 'success',
    isError: status === 'error',
  };
};

export default useAsync;

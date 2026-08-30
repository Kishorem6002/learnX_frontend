import { useState, useCallback, useEffect } from 'react';

/**
 * Custom hook to execute asynchronous functions with full state machine tracking
 * (loading, error, data, isEmpty, execute, refetch, mutate).
 * 
 * @param {Function} asyncFunction - The promise-returning async function
 * @param {boolean} immediate - Whether to execute immediately on mount
 * @param {Array} dependencies - Dependency array to trigger refetch when changed
 * @param {*} initialData - Default value for data state
 */
export function useAsync(asyncFunction, immediate = true, dependencies = [], initialData = null) {
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState(null);

  const execute = useCallback(
    async (...params) => {
      setLoading(true);
      setError(null);
      try {
        const response = await asyncFunction(...params);
        setData(response);
        setLoading(false);
        return { data: response, error: null };
      } catch (err) {
        const message = err?.message || 'An unexpected error occurred';
        setError(message);
        setLoading(false);
        return { data: null, error: message };
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [asyncFunction, ...dependencies]
  );

  useEffect(() => {
    if (immediate) {
      execute();
    }
  }, [execute, immediate]);

  const mutate = useCallback((updater) => {
    setData((prev) => (typeof updater === 'function' ? updater(prev) : updater));
  }, []);

  const isEmpty =
    !loading &&
    !error &&
    (data === null ||
      data === undefined ||
      (Array.isArray(data) && data.length === 0) ||
      (typeof data === 'object' && Object.keys(data).length === 0));

  return {
    data,
    loading,
    error,
    isEmpty,
    refetch: execute,
    execute,
    mutate,
    setData,
  };
}

export default useAsync;

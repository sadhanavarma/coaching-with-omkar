import { useCallback, useEffect, useState } from 'react';

/**
 * Reusable async data-fetching hook with loading, error, and manual reload
 */
export const useAsyncData = (fetcher, initialValue = []) => {
  const [data, setData] = useState(initialValue);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetcher();
      setData(result);
    } catch (err) {
      setError(err?.message || 'Unable to load data right now.');
    } finally {
      setLoading(false);
    }
  }, [fetcher]);

  useEffect(() => {
    load();
  }, [load]);

  return { data, setData, loading, error, reload: load };
};

import { useState, useCallback } from 'react';
import { handleApiError } from '../utils/errorHandler';

interface UseApiOptions {
  onSuccess?: (data: any) => void;
  onError?: (error: any) => void;
  showSuccessToast?: boolean;
  showErrorToast?: boolean;
  successMessage?: string;
  errorMessage?: string;
}

export function useApi<T = any>(
  apiFunction: (...args: any[]) => Promise<T>,
  options: UseApiOptions = {}
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);

  const {
    onSuccess,
    onError,
    showErrorToast = true,
    errorMessage
  } = options;

  const execute = useCallback(async (...args: any[]) => {
    try {
      setLoading(true);
      setError(null);
      
      const result = await apiFunction(...args);
      setData(result);
      
      if (onSuccess) {
        onSuccess(result);
      }
      
      return result;
    } catch (err) {
      setError(err);
      
      if (showErrorToast) {
        handleApiError(err, errorMessage);
      }
      
      if (onError) {
        onError(err);
      }
      
      throw err;
    } finally {
      setLoading(false);
    }
  }, [apiFunction, onSuccess, onError, showErrorToast, errorMessage]);

  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);

  return {
    data,
    loading,
    error,
    execute,
    reset
  };
}

// Hook for handling paginated data
export function usePaginatedApi<T = any>(
  apiFunction: (params: any) => Promise<{ content: T[]; totalElements: number; totalPages: number; }>,
  initialParams: any = {}
) {
  const [data, setData] = useState<T[]>([]);
  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);

  const fetchData = useCallback(async (params = {}) => {
    try {
      setLoading(true);
      setError(null);
      
      const mergedParams = { ...initialParams, ...params };
      const result = await apiFunction(mergedParams);
      
      setData(result.content);
      setTotalElements(result.totalElements);
      setTotalPages(result.totalPages);
      setCurrentPage(mergedParams.page || 0);
      
      return result;
    } catch (err) {
      setError(err);
      handleApiError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [apiFunction, initialParams]);

  const loadMore = useCallback(async () => {
    if (currentPage + 1 < totalPages) {
      const nextPageData = await fetchData({ page: currentPage + 1 });
      setData(prev => [...prev, ...nextPageData.content]);
    }
  }, [currentPage, totalPages, fetchData]);

  const refresh = useCallback(() => {
    return fetchData({ page: 0 });
  }, [fetchData]);

  return {
    data,
    totalElements,
    totalPages,
    currentPage,
    loading,
    error,
    fetchData,
    loadMore,
    refresh,
    hasMore: currentPage + 1 < totalPages
  };
}
import { useState, useEffect, useCallback, useRef } from "react"

interface UseFetchOptions<T> {
  immediate?: boolean
  initialData?: T | null
  onSuccess?: (data: T) => void
  onError?: (error: Error) => void
  refetchInterval?: number
}

interface UseFetchResult<T> {
  data: T | null
  isLoading: boolean
  error: Error | null
  lastUpdated: Date | null
  refetch: () => Promise<void>
  mutate: (data: T) => void
}

export function useFetch<T>(
  fetcher: () => Promise<T>,
  options: UseFetchOptions<T> = {}
): UseFetchResult<T> {
  const {
    immediate = true,
    initialData = null,
    onSuccess,
    onError,
    refetchInterval,
  } = options

  const [data, setData] = useState<T | null>(initialData)
  const [isLoading, setIsLoading] = useState<boolean>(immediate)
  const [error, setError] = useState<Error | null>(null)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)

  // Use refs to always access latest values without causing re-renders
  const fetcherRef = useRef(fetcher)
  const onSuccessRef = useRef(onSuccess)
  const onErrorRef = useRef(onError)

  useEffect(() => {
    fetcherRef.current = fetcher
  }, [fetcher])

  useEffect(() => {
    onSuccessRef.current = onSuccess
  }, [onSuccess])

  useEffect(() => {
    onErrorRef.current = onError
  }, [onError])

  const fetchData = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      const result = await fetcherRef.current()
      setData(result)
      setLastUpdated(new Date())
      onSuccessRef.current?.(result)
    } catch (err) {
      const errorObj = err instanceof Error ? err : new Error(String(err))
      setError(errorObj)
      onErrorRef.current?.(errorObj)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const mutate = useCallback((newData: T) => {
    setData(newData)
    setLastUpdated(new Date())
  }, [])

  // Fetch on mount if immediate
  useEffect(() => {
    if (immediate) {
      fetchData()
    }
    // Only run on mount — fetchData is stable (empty deps)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [immediate])

  // Set up refetch interval
  useEffect(() => {
    if (!refetchInterval || refetchInterval <= 0) return

    const interval = setInterval(() => {
      fetchData()
    }, refetchInterval)

    return () => clearInterval(interval)
  }, [refetchInterval, fetchData])

  return {
    data,
    isLoading,
    error,
    lastUpdated,
    refetch: fetchData,
    mutate,
  }
}

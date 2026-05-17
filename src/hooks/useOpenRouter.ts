import { useCallback } from "react"
import { useFetch } from "./useFetch"
import { fetchXiaomiModels } from "@/services/openrouter"
import type { OpenRouterModel } from "@/types"

interface UseOpenRouterOptions {
  immediate?: boolean
  refetchInterval?: number
}

export function useOpenRouter(options: UseOpenRouterOptions = {}) {
  const fetcher = useCallback(() => fetchXiaomiModels(), [])

  return useFetch<OpenRouterModel[]>(fetcher, {
    immediate: options.immediate ?? true,
    refetchInterval: options.refetchInterval,
  })
}

export function useOpenRouterModel(modelId: string) {
  const fetcher = useCallback(async () => {
    const models = await fetchXiaomiModels()
    return models.find(m => m.id === modelId) ?? null
  }, [modelId])

  return useFetch<OpenRouterModel | null>(fetcher)
}

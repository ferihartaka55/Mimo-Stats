import { useCallback } from "react"
import { useFetch } from "./useFetch"
import { fetchHuggingFaceModels, fetchOrgModels } from "@/services/huggingface"
import type { HuggingFaceModel } from "@/types"

interface UseHuggingFaceOptions {
  immediate?: boolean
  refetchInterval?: number
  org?: string
}

export function useHuggingFace(options: UseHuggingFaceOptions = {}) {
  const fetcher = useCallback(
    () => (options.org ? fetchOrgModels(options.org) : fetchHuggingFaceModels()),
    [options.org]
  )

  return useFetch<HuggingFaceModel[]>(fetcher, {
    immediate: options.immediate ?? true,
    refetchInterval: options.refetchInterval,
  })
}

export function useHuggingFaceModel(repo: string) {
  const fetcher = useCallback(async () => {
    const models = await fetchHuggingFaceModels()
    return models.find(m => m.id === repo) ?? null
  }, [repo])

  return useFetch<HuggingFaceModel | null>(fetcher)
}

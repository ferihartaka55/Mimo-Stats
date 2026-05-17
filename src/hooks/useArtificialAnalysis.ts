import { useCallback } from "react"
import { useFetch } from "./useFetch"
import {
  fetchMiMoModels,
  fetchModelBySlug,
} from "@/services/artificialanalysis"
import type { ArtificialAnalysisModel } from "@/types"

interface UseArtificialAnalysisOptions {
  immediate?: boolean
  refetchInterval?: number
}

export function useArtificialAnalysis(
  options: UseArtificialAnalysisOptions = {}
) {
  const fetcher = useCallback(() => fetchMiMoModels(), [])

  return useFetch<ArtificialAnalysisModel[]>(fetcher, {
    immediate: options.immediate ?? true,
    refetchInterval: options.refetchInterval,
  })
}

export function useArtificialAnalysisModel(slug: string) {
  const fetcher = useCallback(() => fetchModelBySlug(slug), [slug])

  return useFetch<ArtificialAnalysisModel | null>(fetcher)
}

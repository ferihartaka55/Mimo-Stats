import { createContext, useContext, type ReactNode } from "react"
import { useOpenRouter } from "@/hooks/useOpenRouter"
import { useHuggingFace } from "@/hooks/useHuggingFace"
import { useArtificialAnalysis } from "@/hooks/useArtificialAnalysis"
import type {
  OpenRouterModel,
  HuggingFaceModel,
  ArtificialAnalysisModel,
} from "@/types"

interface DataContextValue {
  // OpenRouter data
  openRouterModels: OpenRouterModel[] | null
  isOpenRouterLoading: boolean
  openRouterError: Error | null
  refetchOpenRouter: () => Promise<void>
  openRouterLastUpdated: Date | null

  // HuggingFace data
  huggingFaceModels: HuggingFaceModel[] | null
  isHuggingFaceLoading: boolean
  huggingFaceError: Error | null
  refetchHuggingFace: () => Promise<void>
  huggingFaceLastUpdated: Date | null

  // Artificial Analysis data
  artificialAnalysisData: ArtificialAnalysisModel[] | null
  isArtificialAnalysisLoading: boolean
  artificialAnalysisError: Error | null
  refetchArtificialAnalysis: () => Promise<void>
  artificialAnalysisLastUpdated: Date | null

  // Combined loading state
  isLoading: boolean
  hasError: boolean
}

const DataContext = createContext<DataContextValue | undefined>(undefined)

interface DataProviderProps {
  children: ReactNode
  refetchInterval?: number
}

export function DataProvider({
  children,
  refetchInterval = 5 * 60 * 1000, // 5 minutes default
}: DataProviderProps) {
  const {
    data: openRouterModels,
    isLoading: isOpenRouterLoading,
    error: openRouterError,
    refetch: refetchOpenRouter,
    lastUpdated: openRouterLastUpdated,
  } = useOpenRouter({ refetchInterval })

  const {
    data: huggingFaceModels,
    isLoading: isHuggingFaceLoading,
    error: huggingFaceError,
    refetch: refetchHuggingFace,
    lastUpdated: huggingFaceLastUpdated,
  } = useHuggingFace({ refetchInterval })

  const {
    data: artificialAnalysisData,
    isLoading: isArtificialAnalysisLoading,
    error: artificialAnalysisError,
    refetch: refetchArtificialAnalysis,
    lastUpdated: artificialAnalysisLastUpdated,
  } = useArtificialAnalysis({ refetchInterval })

  const isLoading =
    isOpenRouterLoading || isHuggingFaceLoading || isArtificialAnalysisLoading

  const hasError =
    !!openRouterError || !!huggingFaceError || !!artificialAnalysisError

  const value: DataContextValue = {
    openRouterModels,
    isOpenRouterLoading,
    openRouterError,
    refetchOpenRouter,
    openRouterLastUpdated,
    huggingFaceModels,
    isHuggingFaceLoading,
    huggingFaceError,
    refetchHuggingFace,
    huggingFaceLastUpdated,
    artificialAnalysisData,
    isArtificialAnalysisLoading,
    artificialAnalysisError,
    refetchArtificialAnalysis,
    artificialAnalysisLastUpdated,
    isLoading,
    hasError,
  }

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export function useDataContext() {
  const context = useContext(DataContext)

  if (context === undefined) {
    throw new Error("useDataContext must be used within a DataProvider")
  }

  return context
}

// Convenience hooks for specific data
export function useModels() {
  const { openRouterModels, isOpenRouterLoading, openRouterError } =
    useDataContext()
  return {
    models: openRouterModels,
    isLoading: isOpenRouterLoading,
    error: openRouterError,
  }
}

export function useHuggingFaceData() {
  const { huggingFaceModels, isHuggingFaceLoading, huggingFaceError } =
    useDataContext()
  return {
    models: huggingFaceModels,
    isLoading: isHuggingFaceLoading,
    error: huggingFaceError,
  }
}

export function useArtificialAnalysisDataContext() {
  const {
    artificialAnalysisData,
    isArtificialAnalysisLoading,
    artificialAnalysisError,
  } = useDataContext()
  return {
    data: artificialAnalysisData,
    isLoading: isArtificialAnalysisLoading,
    error: artificialAnalysisError,
  }
}

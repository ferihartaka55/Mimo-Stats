import { ModelCard } from "./ModelCard"
import { LoadingSpinner, ErrorDisplay } from "@/components/shared"
import type { OpenRouterModel, HuggingFaceModel } from "@/types"
import { formatDownloads } from "@/services/huggingface"

interface ModelGridProps {
  models: OpenRouterModel[] | null
  hfModels: HuggingFaceModel[] | null
  isLoading: boolean
  error: Error | null
  onRetry?: () => void
}

export function ModelGrid({ models, hfModels, isLoading, error, onRetry }: ModelGridProps) {
  if (isLoading) {
    return <LoadingSpinner text="Loading models from OpenRouter..." />
  }

  if (error) {
    return <ErrorDisplay error={error} retry={onRetry} />
  }

  if (!models || models.length === 0) {
    return (
      <div className="py-8 text-center text-sm text-muted-foreground">
        No Xiaomi models found on OpenRouter.
      </div>
    )
  }

  const getHfData = (modelId: string) => {
    if (!hfModels) return undefined
    // Map OpenRouter IDs to HuggingFace repos
    const repoMap: Record<string, string> = {
      "mimo-v2.5-pro": "XiaomiMiMo/MiMo-V2.5-Pro",
      "mimo-v2.5": "XiaomiMiMo/MiMo-V2.5",
      "mimo-v2-flash": "XiaomiMiMo/MiMo-V2-Flash",
    }

    const key = Object.keys(repoMap).find(k => modelId.includes(k))
    if (!key) return undefined

    const hfModel = hfModels.find(m => m.id === repoMap[key])
    if (!hfModel) return undefined

    return {
      downloads: formatDownloads(hfModel.downloads),
      likes: hfModel.likes,
    }
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {models.map((model) => {
        const hfData = getHfData(model.id)
        return (
          <ModelCard
            key={model.id}
            model={model}
            hfDownloads={hfData?.downloads}
            hfLikes={hfData?.likes}
          />
        )
      })}
    </div>
  )
}

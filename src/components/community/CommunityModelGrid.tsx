import { LoadingSpinner, ErrorDisplay } from "@/components/shared"
import { CommunityModelCard } from "./CommunityModelCard"
import type { HuggingFaceModel } from "@/types"

interface CommunityModelGridProps {
  models: HuggingFaceModel[]
  isLoading: boolean
  error: Error | null
  onRetry?: () => void
}

export function CommunityModelGrid({
  models,
  isLoading,
  error,
  onRetry,
}: CommunityModelGridProps) {
  // Sort models by downloads descending
  const sortedModels = [...models].sort((a, b) => b.downloads - a.downloads)

  if (isLoading) {
    return <LoadingSpinner text="Loading HuggingFace data..." />
  }

  if (error) {
    return <ErrorDisplay error={error} retry={onRetry} />
  }

  if (sortedModels.length === 0) {
    return (
      <div className="py-8 text-center text-sm text-muted-foreground">
        No models found.
      </div>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {sortedModels.map((model) => (
        <CommunityModelCard key={model.id} model={model} />
      ))}
    </div>
  )
}

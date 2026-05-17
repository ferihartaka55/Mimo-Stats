import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { OpenRouterModel } from "@/types"
import { formatPrice, formatContextLength } from "@/services/openrouter"

interface ModelCardProps {
  model: OpenRouterModel
  hfDownloads?: string
  hfLikes?: number
}

export function ModelCard({ model, hfDownloads, hfLikes }: ModelCardProps) {
  const getModelBadge = (id: string) => {
    if (id.includes("2.5-pro")) return { label: "Flagship", variant: "default" as const }
    if (id.includes("2.5") && !id.includes("pro")) return { label: "Balanced", variant: "secondary" as const }
    if (id.includes("omni")) return { label: "Multimodal", variant: "secondary" as const }
    if (id.includes("pro") && !id.includes("2.5")) return { label: "Enterprise", variant: "outline" as const }
    if (id.includes("flash")) return { label: "Open Source", variant: "destructive" as const }
    return { label: "Model", variant: "outline" as const }
  }

  const getFeatures = (id: string, modality: string) => {
    const features: string[] = []
    if (modality.includes("text")) features.push("Text")
    if (modality.includes("image")) features.push("Image")
    if (id.includes("2.5-pro") || id.includes("2.5")) features.push("1M Context")
    if (id.includes("flash")) features.push("MoE", "Hybrid Thinking")
    if (id.includes("omni")) features.push("Video", "Audio")
    return features
  }

  const badge = getModelBadge(model.id)
  const features = getFeatures(model.id, model.architecture.modality)
  const inputPrice = formatPrice(model.pricing.prompt)
  const outputPrice = formatPrice(model.pricing.completion)
  const context = formatContextLength(model.context_length)

  return (
    <Card className="group relative">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              {model.name}
              <Badge variant={badge.variant} className="text-[10px]">
                {badge.label}
              </Badge>
            </CardTitle>
            <CardDescription className="mt-1">
              {context} context
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="mb-3 text-xs leading-relaxed text-muted-foreground line-clamp-3">
          {model.description}
        </p>
        <div className="mb-3 flex flex-wrap gap-1">
          {features.map((feature) => (
            <Badge key={feature} variant="outline" className="text-[10px]">
              {feature}
            </Badge>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <div>
            <span className="text-muted-foreground">Input</span>
            <p className="font-heading font-medium">{inputPrice}/M</p>
          </div>
          <div>
            <span className="text-muted-foreground">Output</span>
            <p className="font-heading font-medium">{outputPrice}/M</p>
          </div>
        </div>
        {hfDownloads && (
          <div className="mt-3 flex items-center gap-2 border-t pt-3">
            <span className="text-[10px] text-muted-foreground">
              HuggingFace:
            </span>
            <span className="text-[10px] font-medium">
              {hfDownloads} downloads
            </span>
            {hfLikes !== undefined && (
              <>
                <span className="text-[10px] text-muted-foreground">·</span>
                <span className="text-[10px] font-medium">
                  {hfLikes} likes
                </span>
              </>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

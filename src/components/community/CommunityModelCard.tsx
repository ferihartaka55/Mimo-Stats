import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { formatDownloads, getRepoUrl } from "@/services/huggingface"
import { ArrowSquareOut, DownloadSimple, Heart, Books } from "@phosphor-icons/react"
import type { HuggingFaceModel } from "@/types"

interface CommunityModelCardProps {
  model: HuggingFaceModel
}

export function CommunityModelCard({ model }: CommunityModelCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <CardTitle className="truncate text-sm">
              {model.modelId ?? model.id.split("/").pop()}
            </CardTitle>
            <CardDescription className="mt-1">{model.id}</CardDescription>
          </div>
          <a
            href={getRepoUrl(model.id)}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowSquareOut className="size-4" weight="bold" />
          </a>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {model.pipeline_tag && (
            <Badge variant="outline" className="text-[10px]">
              {model.pipeline_tag}
            </Badge>
          )}

          <div className="grid grid-cols-3 gap-2">
            <div>
              <span className="text-muted-foreground">Downloads</span>
              <p className="flex items-center gap-1 font-heading font-medium">
                <DownloadSimple
                  className="size-3 text-muted-foreground"
                  weight="bold"
                />
                {formatDownloads(model.downloads)}
              </p>
            </div>
            <div>
              <span className="text-muted-foreground">Likes</span>
              <p className="flex items-center gap-1 font-heading font-medium">
                <Heart
                  className="size-3 text-muted-foreground"
                  weight="bold"
                />
                {model.likes}
              </p>
            </div>
            <div>
              <span className="text-muted-foreground">Library</span>
              <p className="flex items-center gap-1 text-xs font-medium">
                <Books
                  className="size-3 text-muted-foreground"
                  weight="bold"
                />
                {model.library_name ?? "\u2014"}
              </p>
            </div>
          </div>

          {model.tags && model.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 border-t pt-3">
              {model.tags.slice(0, 4).map((tag) => (
                <Badge key={tag} variant="secondary" className="text-[9px]">
                  {tag}
                </Badge>
              ))}
              {model.tags.length > 4 && (
                <Badge variant="secondary" className="text-[9px]">
                  +{model.tags.length - 4}
                </Badge>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

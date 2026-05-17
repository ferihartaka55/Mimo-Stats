import { Card, CardContent } from "@/components/ui/card"
import { formatDownloads } from "@/services/huggingface"
import type { HuggingFaceModel } from "@/types"
import {
  Users,
  Star,
  DownloadSimple,
  Heart,
  GitBranch,
  Books,
} from "@phosphor-icons/react"

// ─────────────────────────────────────────────────────────────────────────────
// CommunityStats
// ─────────────────────────────────────────────────────────────────────────────

interface CommunityStatsProps {
  models: HuggingFaceModel[] | null
  isLoading: boolean
}

interface StatEntry {
  icon: React.ElementType
  label: string
  value: string
  color: string
  bg: string
}

export function CommunityStats({ models, isLoading }: CommunityStatsProps) {
  // Compute dynamic stats from HuggingFace data
  const modelCount = models ? models.length : 0
  const totalDownloads = models
    ? models.reduce((sum, m) => sum + m.downloads, 0)
    : 0
  const totalLikes = models ? models.reduce((sum, m) => sum + m.likes, 0) : 0

  const stats: StatEntry[] = [
    {
      icon: Users,
      label: "Team Members",
      value: "43",
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      icon: Star,
      label: "Models",
      value: isLoading ? "..." : `${modelCount}`,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
    },
    {
      icon: DownloadSimple,
      label: "Total Downloads",
      value: isLoading ? "..." : formatDownloads(totalDownloads),
      color: "text-cyan-500",
      bg: "bg-cyan-500/10",
    },
    {
      icon: Heart,
      label: "Total Likes",
      value: isLoading ? "..." : totalLikes.toLocaleString(),
      color: "text-rose-500",
      bg: "bg-rose-500/10",
    },
    {
      icon: GitBranch,
      label: "Collections",
      value: "6",
      color: "text-green-500",
      bg: "bg-green-500/10",
    },
    {
      icon: Books,
      label: "Spaces",
      value: "3",
      color: "text-purple-500",
      bg: "bg-purple-500/10",
    },
  ]

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.label} size="sm">
            <CardContent className="flex items-center gap-3">
              <div
                className={`flex size-8 shrink-0 items-center justify-center ${stat.bg}`}
              >
                <Icon className={`size-4 ${stat.color}`} weight="bold" />
              </div>
              <div>
                <p className="text-muted-foreground">{stat.label}</p>
                <p className="font-heading text-sm font-medium">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}

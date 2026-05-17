import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Brain,
  Target,
  Speedometer,
  Clock,
  Stack,
  Atom,
  ArrowSquareOut,
} from "@phosphor-icons/react"
import { LoadingSpinner, ErrorDisplay } from "@/components/shared"
import type { ArtificialAnalysisModel } from "@/types"

// ─────────────────────────────────────────────────────────────────────────────
// AnalysisCards Component
// ─────────────────────────────────────────────────────────────────────────────

interface AnalysisCardsProps {
  data: ArtificialAnalysisModel[] | null
  isLoading: boolean
  error: Error | null
  onRetry?: () => Promise<void>
}

export function AnalysisCards({
  data,
  isLoading,
  error,
  onRetry,
}: AnalysisCardsProps) {
  if (isLoading) {
    return (
      <Card>
        <CardContent>
          <LoadingSpinner text="Loading Artificial Analysis data..." />
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card>
        <CardContent>
          <ErrorDisplay
            error={error}
            retry={onRetry ? () => onRetry() : undefined}
          />
        </CardContent>
      </Card>
    )
  }

  if (!data || data.length === 0) {
    return (
      <Card>
        <CardContent>
          <div className="flex flex-col items-center justify-center gap-2 py-8">
            <p className="text-sm text-muted-foreground">
              No analysis data available.
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  const model = data[0]

  // Calculate rank by sorting all models by intelligenceIndex descending
  const sortedByIntelligence = [...data].sort(
    (a, b) => b.intelligenceIndex - a.intelligenceIndex
  )
  const rank = sortedByIntelligence.findIndex((m) => m.id === model.id) + 1

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {/* Intelligence Index Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Brain className="size-4 text-purple-500" weight="fill" />
                Intelligence Index
              </CardTitle>
              <CardDescription>
                Artificial Analysis benchmark results
              </CardDescription>
            </div>
            <a
              href="https://artificialanalysis.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              Source
              <ArrowSquareOut className="size-3" weight="bold" />
            </a>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Big Number Display */}
            <div className="flex items-end gap-3">
              <span className="font-heading text-5xl font-bold tracking-tight">
                {model.intelligenceIndex}
              </span>
              <div className="pb-1">
                <span className="text-sm text-muted-foreground">
                  Rank{" "}
                  <span className="font-heading font-medium text-foreground">
                    #{rank}
                  </span>
                </span>
              </div>
            </div>

            <Separator />

            {/* Stats List */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Speedometer
                    className="size-4 text-muted-foreground"
                    weight="bold"
                  />
                  <span className="text-sm text-muted-foreground">Speed</span>
                </div>
                <span className="font-heading font-medium">
                  {model.tokensPerSecond.toFixed(1)} t/s
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock
                    className="size-4 text-muted-foreground"
                    weight="bold"
                  />
                  <span className="text-sm text-muted-foreground">Latency</span>
                </div>
                <span className="font-heading font-medium">
                  {model.timeToFirstToken.toFixed(2)}s
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Stack
                    className="size-4 text-muted-foreground"
                    weight="bold"
                  />
                  <span className="text-sm text-muted-foreground">Coding</span>
                </div>
                <span className="font-heading font-medium">
                  {model.codingIndex}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Atom
                    className="size-4 text-muted-foreground"
                    weight="bold"
                  />
                  <span className="text-sm text-muted-foreground">Math</span>
                </div>
                <span className="font-heading font-medium">
                  {model.mathIndex}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Evaluations Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="size-4 text-blue-500" weight="fill" />
            Key Evaluations
          </CardTitle>
          <CardDescription>Model benchmark evaluation scores</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              <Badge variant="default" className="text-[10px]">
                Intelligence: {model.intelligenceIndex}
              </Badge>
              <Badge variant="default" className="text-[10px]">
                Coding: {model.codingIndex}
              </Badge>
              <Badge variant="default" className="text-[10px]">
                Math: {model.mathIndex}
              </Badge>
              <Badge variant="outline" className="text-[10px]">
                MMLU Pro: {model.mmluPro}
              </Badge>
              <Badge variant="outline" className="text-[10px]">
                GPQA: {model.gpqa}
              </Badge>
              <Badge variant="outline" className="text-[10px]">
                HLE: {model.hle}
              </Badge>
              <Badge variant="secondary" className="text-[10px]">
                SciCode: {model.sciCode}
              </Badge>
              <Badge variant="secondary" className="text-[10px]">
                AIME: {model.aime}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

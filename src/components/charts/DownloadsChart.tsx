import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import type { HuggingFaceModel } from "@/types"

// ─────────────────────────────────────────────────────────────────────────────
// Chart Config
// ─────────────────────────────────────────────────────────────────────────────

const chartConfig = {
  downloads: {
    label: "Downloads",
    theme: {
      light: "#06b6d4",
      dark: "#22d3ee",
    },
  },
} satisfies ChartConfig

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

function formatDownloads(count: number): string {
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(1)}M`
  if (count >= 1_000) return `${(count / 1_000).toFixed(1)}K`
  return count.toString()
}

// ─────────────────────────────────────────────────────────────────────────────
// DownloadsChart
// ─────────────────────────────────────────────────────────────────────────────

interface DownloadsChartProps {
  models: HuggingFaceModel[] | null
}

export function DownloadsChart({ models }: DownloadsChartProps) {
  if (!models || models.length === 0) return null

  const chartData = models.map((model) => ({
    name: model.id.split("/").pop() ?? model.id,
    downloads: model.downloads,
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>HuggingFace Downloads</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <BarChart
            data={chartData}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid vertical={false} />
            <XAxis dataKey="name" tickLine={false} axisLine={false} />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickFormatter={(value: number) => formatDownloads(value)}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  formatter={(value) => formatDownloads(Number(value))}
                />
              }
            />
            <Bar
              dataKey="downloads"
              fill="var(--color-downloads)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

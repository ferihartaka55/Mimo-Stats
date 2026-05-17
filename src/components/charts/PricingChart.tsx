import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from "@/components/ui/chart"
import type { OpenRouterModel } from "@/types"

// ─────────────────────────────────────────────────────────────────────────────
// Chart Config
// ─────────────────────────────────────────────────────────────────────────────

const chartConfig = {
  input: {
    label: "Input $/M",
    theme: {
      light: "#3b82f6",
      dark: "#60a5fa",
    },
  },
  output: {
    label: "Output $/M",
    theme: {
      light: "#8b5cf6",
      dark: "#a78bfa",
    },
  },
} satisfies ChartConfig

// ─────────────────────────────────────────────────────────────────────────────
// PricingChart
// ─────────────────────────────────────────────────────────────────────────────

interface PricingChartProps {
  models: OpenRouterModel[] | null
}

export function PricingChart({ models }: PricingChartProps) {
  if (!models || models.length === 0) return null

  const chartData = models.map((model) => ({
    name: model.name.replace("Xiaomi ", ""),
    input: parseFloat(model.pricing.prompt) * 1_000_000,
    output: parseFloat(model.pricing.completion) * 1_000_000,
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>Price per Million Tokens</CardTitle>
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
              tickFormatter={(value: number) => `$${value.toFixed(1)}`}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  formatter={(value) => `$${Number(value).toFixed(2)}/M`}
                />
              }
            />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar
              dataKey="input"
              fill="var(--color-input)"
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="output"
              fill="var(--color-output)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

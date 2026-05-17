import { Bar, BarChart, CartesianGrid, Cell, XAxis, YAxis } from "recharts"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { pinchBenchData, extractModelName } from "@/components/benchmarks/data"

// ─────────────────────────────────────────────────────────────────────────────
// Chart Config
// ─────────────────────────────────────────────────────────────────────────────

const chartConfig = {
  bestScore: {
    label: "Best Score",
    theme: {
      light: "#404040",
      dark: "#d4d4d4",
    },
  },
  xiaomi: {
    label: "Xiaomi MiMo",
    theme: {
      light: "#f97316",
      dark: "#fb923c",
    },
  },
} satisfies ChartConfig

// ─────────────────────────────────────────────────────────────────────────────
// PinchBenchChart
// ─────────────────────────────────────────────────────────────────────────────

export function PinchBenchChart() {
  const data = pinchBenchData.map((entry) => ({
    ...entry,
    name: extractModelName(entry.model),
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>PinchBench Score Comparison</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[400px] w-full">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid horizontal={false} />
            <XAxis type="number" domain={[80, 100]} />
            <YAxis
              type="category"
              dataKey="name"
              width={130}
              tickLine={false}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  formatter={(value) => [`${value}%`, "Best Score"]}
                />
              }
            />
            <Bar dataKey="bestScore" radius={[0, 4, 4, 0]} barSize={20}>
              {data.map((entry) => (
                <Cell
                  key={entry.model}
                  fill={
                    entry.isXiaomi
                      ? "var(--color-xiaomi)"
                      : "var(--color-bestScore)"
                  }
                />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

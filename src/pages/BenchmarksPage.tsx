import { Link } from "react-router-dom"
import { SectionHeader } from "@/components/shared"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Stack } from "@phosphor-icons/react"
import {
  PinchBenchTable,
  AnalysisCards,
  HighlightGrid,
} from "@/components/benchmarks"
import { PinchBenchChart } from "@/components/charts"
import { useDataContext } from "@/context"

// ─────────────────────────────────────────────────────────────────────────────
// BenchmarksPage Component
// ─────────────────────────────────────────────────────────────────────────────

export default function BenchmarksPage() {
  const {
    artificialAnalysisData,
    isArtificialAnalysisLoading,
    artificialAnalysisError,
    refetchArtificialAnalysis,
  } = useDataContext()

  return (
    <div className="space-y-10">
      {/* ── Header Section ────────────────────────────────────────────── */}
      <section className="space-y-6">
        <SectionHeader
          title="Benchmark Results"
          description="Comprehensive performance benchmarks from PinchBench and Artificial Analysis, showcasing MiMo's competitive positioning against frontier models."
        />

        <Tabs defaultValue="pinchbench">
          <TabsList variant="line">
            <TabsTrigger value="pinchbench">PinchBench</TabsTrigger>
            <TabsTrigger value="artificial-analysis">
              Artificial Analysis
            </TabsTrigger>
            <TabsTrigger value="highlights">Highlights</TabsTrigger>
          </TabsList>

          {/* ── PinchBench Tab ───────────────────────────────────────── */}
          <TabsContent value="pinchbench" className="mt-6">
            <PinchBenchTable />
            <div className="mt-6">
              <PinchBenchChart />
            </div>
          </TabsContent>

          {/* ── Artificial Analysis Tab ─────────────────────────────── */}
          <TabsContent value="artificial-analysis" className="mt-6">
            <AnalysisCards
              data={artificialAnalysisData}
              isLoading={isArtificialAnalysisLoading}
              error={artificialAnalysisError}
              onRetry={refetchArtificialAnalysis}
            />
          </TabsContent>

          {/* ── Highlights Tab ─────────────────────────────────────── */}
          <TabsContent value="highlights" className="mt-6">
            <HighlightGrid />
          </TabsContent>
        </Tabs>
      </section>

      <Separator />

      {/* ── Navigation Link ────────────────────────────────────────────── */}
      <section className="flex justify-center">
        <Link
          to="/models"
          className="inline-flex items-center gap-1.5 bg-muted px-4 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted/80 hover:text-foreground"
        >
          <Stack className="size-3.5" weight="bold" />
          View Model Lineup
        </Link>
      </section>
    </div>
  )
}

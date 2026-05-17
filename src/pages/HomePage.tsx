import { useMemo } from "react"
import { Link } from "react-router-dom"
import { useDataContext } from "@/context"
import { StatCard, SectionHeader } from "@/components/shared"
import { ModelGrid } from "@/components/models"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { formatDownloads } from "@/services/huggingface"
import {
  TrendUp,
  Code,
  Sparkle,
  Brain,
  Lightning,
  Image,
  Crown,
  Gauge,
  DownloadSimple,
  Stack,
  Plug
} from "@phosphor-icons/react"

// ─────────────────────────────────────────────────────────────────────────────
// Key Highlights (curated editorial content — stays static)
// ─────────────────────────────────────────────────────────────────────────────

const highlights = [
  {
    icon: TrendUp,
    title: "#2 on PinchBench",
    description:
      "Ranked #2 overall on the PinchBench agentic benchmark, surpassing models from OpenAI, Anthropic, and Google.",
    color: "text-orange-500",
    bg: "bg-orange-500/10",
    badge: "PinchBench",
    badgeVariant: "outline" as const,
  },
  {
    icon: Code,
    title: "#1 Open Source on SWE-bench",
    description:
      "Top-performing open source model on SWE-bench Verified, solving real-world GitHub issues with agentic precision.",
    color: "text-green-500",
    bg: "bg-green-500/10",
    badge: "SWE-bench",
    badgeVariant: "outline" as const,
  },
  {
    icon: Sparkle,
    title: "1M Context Windows",
    description:
      "Supports up to 1 million token context windows, enabling analysis of entire codebases and long documents in a single pass.",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    badge: "Context",
    badgeVariant: "outline" as const,
  },
  {
    icon: Brain,
    title: "Agentic Excellence",
    description:
      "Built from the ground up for agentic workflows — tool use, multi-step reasoning, and autonomous task completion.",
    color: "text-purple-500",
    bg: "bg-purple-500/10",
    badge: "Agents",
    badgeVariant: "outline" as const,
  },
  {
    icon: Lightning,
    title: "Cost Efficient",
    description:
      "Delivers frontier-level performance at a fraction of the cost. Ideal for production deployments at scale.",
    color: "text-cyan-500",
    bg: "bg-cyan-500/10",
    badge: "Pricing",
    badgeVariant: "outline" as const,
  },
  {
    icon: Image,
    title: "Omnimodal",
    description:
      "Natively supports text, image, and code inputs with multimodal reasoning across all supported formats.",
    color: "text-red-500",
    bg: "bg-red-500/10",
    badge: "Multimodal",
    badgeVariant: "outline" as const,
  },
]

// ─────────────────────────────────────────────────────────────────────────────
// HomePage Component
// ─────────────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const {
    openRouterModels,
    huggingFaceModels,
    isOpenRouterLoading,
    isHuggingFaceLoading,
    openRouterError,
    refetchOpenRouter,
    artificialAnalysisData,
  } = useDataContext()

  // ── Compute dynamic stats from live API data ───────────────────────
  const stats = useMemo(() => {
    // Intelligence: find the best intelligenceIndex across all AA models
    const bestIntelligence = artificialAnalysisData?.length
      ? artificialAnalysisData.reduce(
          (best, m) =>
            m.intelligenceIndex > best.intelligenceIndex ? m : best,
          artificialAnalysisData[0]
        )
      : null

    // Speed: find the fastest model
    const fastestModel = artificialAnalysisData?.length
      ? artificialAnalysisData.reduce(
          (fastest, m) =>
            m.tokensPerSecond > fastest.tokensPerSecond ? m : fastest,
          artificialAnalysisData[0]
        )
      : null

    // HF Downloads: sum all model downloads
    const totalDownloads = huggingFaceModels?.length
      ? huggingFaceModels.reduce((sum, m) => sum + m.downloads, 0)
      : 0

    // Models: count from OpenRouter
    const modelCount = openRouterModels?.length ?? 0
    const modelNames =
      openRouterModels?.map((m) => m.name.replace("MiMo-", "")).join(" · ") ??
      ""

    return {
      bestIntelligence,
      fastestModel,
      totalDownloads,
      modelCount,
      modelNames,
    }
  }, [artificialAnalysisData, huggingFaceModels, openRouterModels])

  return (
    <div className="space-y-10">
      {/* ── Hero Section ──────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="font-heading text-2xl font-bold tracking-tight">
            Xiaomi MiMo
          </h1>
        </div>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Xiaomi's open-source reasoning model family built on a custom
          Reinforcement Learning (RL) pipeline. MiMo models achieve
          frontier-level performance on agentic benchmarks while remaining fully
          open source under the Apache 2.0 license.
        </p>
        <div className="flex flex-wrap gap-2">
          <Link
            to="https://platform.xiaomimimo.com"
            className="inline-flex items-center gap-1.5 bg-foreground px-3 py-1.5 text-xs font-medium text-background transition-opacity hover:opacity-90"
          >
            <Plug className="size-3.5" weight="bold" />
            API Platform
          </Link>
          <Link
            to="/models"
            className="inline-flex items-center gap-1.5 bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted/80 hover:text-foreground"
          >
            <Stack className="size-3.5" weight="bold" />
            View All Models
          </Link>
        </div>
      </section>

      {/* ── Quick Stats (all from live API data) ──────────────────────── */}
      <section>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            icon={Crown}
            label="Intelligence"
            value={
              stats.bestIntelligence
                ? `${stats.bestIntelligence.intelligenceIndex}`
                : "..."
            }
            subtext={
              stats.bestIntelligence
                ? `Best of ${artificialAnalysisData!.length} models`
                : "Artificial Analysis"
            }
          />
          <StatCard
            icon={Gauge}
            label="Speed"
            value={
              stats.fastestModel
                ? `${stats.fastestModel.tokensPerSecond.toFixed(1)} t/s`
                : "..."
            }
            subtext={
              stats.fastestModel ? stats.fastestModel.name : "Tokens per second"
            }
          />
          <StatCard
            icon={DownloadSimple}
            label="HF Downloads"
            value={
              isHuggingFaceLoading
                ? "..."
                : formatDownloads(stats.totalDownloads)
            }
            subtext={
              huggingFaceModels?.length
                ? `${huggingFaceModels.length} models`
                : "HuggingFace total"
            }
          />
          <StatCard
            icon={Stack}
            label="Models"
            value={isOpenRouterLoading ? "..." : `${stats.modelCount} Models`}
            subtext={
              isOpenRouterLoading
                ? "Loading..."
                : stats.modelNames || "On OpenRouter"
            }
          />
        </div>
      </section>

      <Separator />

      {/* ── Model Lineup ──────────────────────────────────────────────── */}
      <section>
        <SectionHeader
          title="Model Lineup"
          description="Xiaomi MiMo models available on OpenRouter with live HuggingFace download stats."
          action={
            <Link
              to="/models"
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              View all →
            </Link>
          }
        />
        <ModelGrid
          models={openRouterModels}
          hfModels={huggingFaceModels}
          isLoading={isOpenRouterLoading}
          error={openRouterError}
          onRetry={refetchOpenRouter}
        />
      </section>

      <Separator />

      {/* ── Key Highlights ────────────────────────────────────────────── */}
      <section>
        <SectionHeader
          title="Key Highlights"
          description="What makes Xiaomi MiMo stand out in the open-source AI landscape."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((item) => {
            const Icon = item.icon
            return (
              <Card key={item.title} size="sm">
                <CardHeader>
                  <div className="mb-2 flex items-center gap-2">
                    <div
                      className={`flex size-7 items-center justify-center ${item.bg}`}
                    >
                      <Icon
                        className={`size-3.5 ${item.color}`}
                        weight="bold"
                      />
                    </div>
                    <Badge variant={item.badgeVariant} className="text-[10px]">
                      {item.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-sm">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{item.description}</CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>
    </div>
  )
}

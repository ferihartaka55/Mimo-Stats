import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { SectionHeader } from "@/components/shared"
import {
  Brain,
  Code,
  Sparkle,
  Lightning,
  Shield,
  Globe,
  ArrowSquareOut,
  Rocket,
  Target,
  Cpu,
} from "@phosphor-icons/react"

// ─────────────────────────────────────────────────────────────────────────────
// Data
// ─────────────────────────────────────────────────────────────────────────────

const timeline = [
  {
    date: "Dec 14, 2025",
    event: "MiMo-V2-Flash Released",
    description:
      "Open-source MoE model with 309B parameters (15B active). #1 open-source model on SWE-bench Verified.",
  },
  {
    date: "Mar 18, 2026",
    event: "MiMo-V2-Pro & V2-Omni Launched",
    description:
      "Flagship agentic model and frontier omni-modal model processing image, video, and audio.",
  },
  {
    date: "Apr 22, 2026",
    event: "MiMo-V2.5-Pro & V2.5 Released",
    description:
      "Latest generation with 1T parameters, 1M context windows, and #2 ranking on PinchBench.",
  },
]

const capabilities = [
  {
    icon: Brain,
    title: "Reinforcement Learning Pipeline",
    description:
      "Built on a custom RL pipeline that trains models for complex reasoning, agentic workflows, and multi-step task completion.",
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
  {
    icon: Code,
    title: "Agentic by Design",
    description:
      "Optimized for tool use, function calling, and autonomous task execution with support for 1000+ sequential tool calls.",
    color: "text-green-500",
    bg: "bg-green-500/10",
  },
  {
    icon: Sparkle,
    title: "Omnimodal Architecture",
    description:
      "Native support for text, image, video, and audio inputs with unified multimodal reasoning capabilities.",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    icon: Lightning,
    title: "Hybrid Thinking",
    description:
      "Supports both fast inference and deep reasoning modes, allowing flexible cost-performance tradeoffs.",
    color: "text-amber-500",
    bg: "bg-amber-500/10",
  },
  {
    icon: Shield,
    title: "Open Source",
    description:
      "MiMo-V2-Flash is fully open source under Apache 2.0, enabling community contributions and transparent development.",
    color: "text-cyan-500",
    bg: "bg-cyan-500/10",
  },
  {
    icon: Globe,
    title: "Multilingual",
    description:
      "Top performance on multilingual benchmarks, supporting diverse languages and use cases across global deployments.",
    color: "text-red-500",
    bg: "bg-red-500/10",
  },
]

const architecturePoints = [
  {
    icon: Cpu,
    label: "Model Architecture",
    value: "Mixture of Experts (MoE)",
  },
  {
    icon: Target,
    label: "Training Method",
    value: "Custom Reinforcement Learning",
  },
  {
    icon: Rocket,
    label: "Context Window",
    value: "Up to 1M tokens",
  },
]

// ─────────────────────────────────────────────────────────────────────────────
// AboutPage
// ─────────────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <div className="space-y-10">
      {/* ── Header Section ────────────────────────────────────────────── */}
      <section className="space-y-4">
        <SectionHeader
          title="About Xiaomi MiMo"
          description="Frontier AI models built for the agentic era"
        />

        <Card>
          <CardContent className="pt-6">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Xiaomi MiMo is a family of frontier AI models developed by
              Xiaomi's AI research team. Built on a custom Reinforcement
              Learning (RL) pipeline, MiMo models achieve frontier-level
              performance on agentic benchmarks while maintaining cost
              efficiency and open-source accessibility.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              The MiMo family spans from the flagship 1T-parameter MiMo-V2.5-Pro
              to the open-source 309B MoE MiMo-V2-Flash, covering a wide range
              of use cases from enterprise agentic workflows to cost-efficient
              production deployments.
            </p>
          </CardContent>
        </Card>
      </section>

      <Separator />

      {/* ── Architecture ──────────────────────────────────────────────── */}
      <section className="space-y-6">
        <SectionHeader
          title="Architecture"
          description="Key technical details of the MiMo model family"
        />

        <div className="grid gap-4 sm:grid-cols-3">
          {architecturePoints.map((point) => {
            const Icon = point.icon
            return (
              <Card key={point.label}>
                <CardContent className="flex items-start gap-3 pt-6">
                  <div className="flex size-8 shrink-0 items-center justify-center bg-muted">
                    <Icon
                      className="size-4 text-muted-foreground"
                      weight="bold"
                    />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {point.label}
                    </p>
                    <p className="text-sm font-medium">{point.value}</p>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      <Separator />

      {/* ── Capabilities ──────────────────────────────────────────────── */}
      <section className="space-y-6">
        <SectionHeader
          title="Key Capabilities"
          description="What sets MiMo models apart"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((cap) => {
            const Icon = cap.icon
            return (
              <Card key={cap.title}>
                <CardHeader>
                  <div className="mb-2 flex items-center gap-2">
                    <div
                      className={`flex size-7 items-center justify-center ${cap.bg}`}
                    >
                      <Icon className={`size-3.5 ${cap.color}`} weight="bold" />
                    </div>
                  </div>
                  <CardTitle className="text-sm">{cap.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{cap.description}</CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      <Separator />

      {/* ── Timeline ──────────────────────────────────────────────────── */}
      <section className="space-y-6">
        <SectionHeader
          title="Timeline"
          description="Key milestones in the MiMo model family"
        />

        <div className="space-y-4">
          {timeline.map((item, index) => (
            <Card key={index}>
              <CardContent className="flex items-start gap-4 pt-6">
                <div className="shrink-0">
                  <Badge variant="outline" className="text-[10px]">
                    {item.date}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm font-medium">{item.event}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Separator />

      {/* ── Links ─────────────────────────────────────────────────────── */}
      <section className="space-y-6">
        <SectionHeader
          title="External Resources"
          description="Learn more about Xiaomi MiMo"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {[
            {
              title: "HuggingFace Organization",
              url: "https://huggingface.co/XiaomiMiMo",
              description:
                "Model weights, documentation, and community discussions.",
            },
            {
              title: "OpenRouter",
              url: "https://openrouter.ai/xiaomi",
              description:
                "Access MiMo models via API with pay-per-token pricing.",
            },
            {
              title: "Artificial Analysis",
              url: "https://artificialanalysis.ai/models/mimo-v2-omni",
              description:
                "Independent benchmark results and performance analysis.",
            },
            {
              title: "PinchBench",
              url: "https://pinchbench.com",
              description:
                "Agentic benchmark leaderboard and evaluation results.",
            },
            {
              title: "MiMo Platform — Token Plans",
              url: "https://platform.xiaomimimo.com/docs/en-US/tokenplan/subscription",
              description:
                "Official subscription plans and token pricing tiers on the MiMo platform.",
            },
            {
              title: "MiMo Platform — Model Updates",
              url: "https://platform.xiaomimimo.com/docs/en-US/updates/model",
              description:
                "Latest model version updates, changelog, and release notes.",
            },
          ].map((link) => (
            <Card key={link.title}>
              <CardHeader>
                <CardTitle className="text-sm">{link.title}</CardTitle>
                <CardDescription>{link.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
                >
                  Visit
                  <ArrowSquareOut className="size-3" weight="bold" />
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}

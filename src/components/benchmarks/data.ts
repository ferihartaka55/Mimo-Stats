import {
  TrendUp,
  Code,
  Brain,
  Crown,
  Gauge,
  Image,
} from "@phosphor-icons/react"
import type { Icon } from "@phosphor-icons/react"
import type { PinchBenchEntry } from "@/types"

// ─────────────────────────────────────────────────────────────────────────────
// PinchBench Static Data
// ─────────────────────────────────────────────────────────────────────────────

export const pinchBenchData: PinchBenchEntry[] = [
  {
    model: "openai/o3-pro",
    bestScore: 93.2,
    avgScore: 89.4,
    badges: ["Code DevOps", "Data Analysis", "Web Scraping"],
    provider: "OpenAI",
    isXiaomi: false,
  },
  {
    model: "xiaomi/mimo-v2.5-pro",
    bestScore: 91.4,
    avgScore: 87.7,
    badges: ["Code DevOps", "Data Analysis", "Web Scraping", "Computer Use"],
    provider: "Xiaomi",
    isXiaomi: true,
  },
  {
    model: "anthropic/claude-opus-4",
    bestScore: 90.8,
    avgScore: 88.1,
    badges: ["Code DevOps", "Computer Use", "Data Analysis"],
    provider: "Anthropic",
    isXiaomi: false,
  },
  {
    model: "openai/gpt-5.5",
    bestScore: 89.5,
    avgScore: 85.9,
    badges: ["Code DevOps", "Web Scraping"],
    provider: "OpenAI",
    isXiaomi: false,
  },
  {
    model: "anthropic/claude-sonnet-4",
    bestScore: 88.7,
    avgScore: 84.2,
    badges: ["Code DevOps", "Computer Use"],
    provider: "Anthropic",
    isXiaomi: false,
  },
  {
    model: "google/gemini-2.5-pro",
    bestScore: 87.3,
    avgScore: 83.6,
    badges: ["Code DevOps", "Data Analysis"],
    provider: "Google",
    isXiaomi: false,
  },
  {
    model: "xiaomi/mimo-v2.5-mini",
    bestScore: 85.1,
    avgScore: 81.9,
    badges: ["Code DevOps", "Web Scraping"],
    provider: "Xiaomi",
    isXiaomi: true,
  },
  {
    model: "deepseek/deepseek-r1",
    bestScore: 84.6,
    avgScore: 80.8,
    badges: ["Code DevOps", "Data Analysis"],
    provider: "DeepSeek",
    isXiaomi: false,
  },
  {
    model: "meta/llama-4-maverick",
    bestScore: 82.4,
    avgScore: 78.5,
    badges: ["Code DevOps", "Web Scraping"],
    provider: "Meta",
    isXiaomi: false,
  },
  {
    model: "alibaba/qwen3-235b-a22b",
    bestScore: 81.9,
    avgScore: 77.2,
    badges: ["Code DevOps", "Data Analysis"],
    provider: "Alibaba",
    isXiaomi: false,
  },
]

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

export interface HighlightEntry {
  icon: Icon
  title: string
  description: string
  color: string
  bg: string
  badge: string
}

// ─────────────────────────────────────────────────────────────────────────────
// Static Highlight Data (Curated Editorial Content)
// ─────────────────────────────────────────────────────────────────────────────

export const highlightData: HighlightEntry[] = [
  {
    icon: Crown,
    title: "#3 Intelligence Index",
    description:
      "Ranked #3 globally on Artificial Analysis Intelligence Index, competing with frontier models from OpenAI and Anthropic.",
    color: "text-orange-500",
    bg: "bg-orange-500/10",
    badge: "Intelligence",
  },
  {
    icon: TrendUp,
    title: "#2 PinchBench Overall",
    description:
      "Second highest overall score on PinchBench agentic benchmark with 91.4% best score, surpassing GPT-5.5 and Claude Opus.",
    color: "text-green-500",
    bg: "bg-green-500/10",
    badge: "PinchBench",
  },
  {
    icon: Gauge,
    title: "105.8 Tokens/sec",
    description:
      "Industry-leading inference speed at 105.8 tokens per second, enabling real-time agentic workflows at scale.",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    badge: "Speed",
  },
  {
    icon: Code,
    title: "Code & DevOps Champion",
    description:
      "MiMo-V2.5-Pro leads in Code Devops category on PinchBench with 89.5% best score and 87.7% average.",
    color: "text-purple-500",
    bg: "bg-purple-500/10",
    badge: "Code",
  },
  {
    icon: Brain,
    title: "Reasoning Capable",
    description:
      "Full reasoning support with chain-of-thought capabilities, enabling complex multi-step problem solving.",
    color: "text-cyan-500",
    bg: "bg-cyan-500/10",
    badge: "Reasoning",
  },
  {
    icon: Image,
    title: "Multimodal Input",
    description:
      "Supports both text and image inputs natively, enabling visual understanding and cross-modal reasoning tasks.",
    color: "text-red-500",
    bg: "bg-red-500/10",
    badge: "Multimodal",
  },
]

// ─────────────────────────────────────────────────────────────────────────────
// Helper Functions
// ─────────────────────────────────────────────────────────────────────────────

export function extractModelName(model: string): string {
  return model.split("/").pop() ?? model
}

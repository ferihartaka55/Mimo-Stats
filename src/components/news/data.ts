// ─────────────────────────────────────────────────────────────────────────────
// News Data — sourced from platform.xiaomimimo.com
// ─────────────────────────────────────────────────────────────────────────────

export interface NewsEntry {
  id: string
  title: string
  date: string
  category: "release" | "update" | "announcement"
  badge: string
  description: string
  highlights: string[]
  url: string
}

export const newsEntries: NewsEntry[] = [
  {
    id: "v2.5-news",
    title: "MiMo V2.5 Model Family Released",
    date: "2026-04-22",
    category: "release",
    badge: "Release",
    description:
      "Xiaomi releases the MiMo V2.5 model family including V2.5-Pro and V2.5, featuring 1M context windows, top agentic benchmark rankings, and native omnimodal capabilities.",
    highlights: [
      "MiMo-V2.5-Pro with 1T parameters and 1M context window",
      "MiMo-V2.5 with 311B parameters at half the inference cost",
      "#2 ranking on PinchBench agentic benchmark (91.4% best score)",
      "#3 on Artificial Analysis Intelligence Index",
      "Native omnimodal support — text, image, video, audio",
      "Available on OpenRouter with competitive pricing",
    ],
    url: "https://platform.xiaomimimo.com/docs/en-US/news/v2.5-news",
  },
  {
    id: "v2.5-open-sourced",
    title: "MiMo V2.5 Open Sourced",
    date: "2026-04-22",
    category: "announcement",
    badge: "Open Source",
    description:
      "Xiaomi open-sources MiMo V2.5 model weights under the Apache 2.0 license, continuing their commitment to open-source AI development.",
    highlights: [
      "Full model weights available on HuggingFace",
      "Apache 2.0 license for commercial and research use",
      "Community contributions welcome",
      "Continues the open-source legacy of MiMo-V2-Flash",
    ],
    url: "https://platform.xiaomimimo.com/docs/en-US/news/v2.5-open-sourced",
  },
  {
    id: "v2.5-tts-release",
    title: "MiMo V2.5 Text-to-Speech Released",
    date: "2026-04-22",
    category: "release",
    badge: "TTS",
    description:
      "Xiaomi launches MiMo V2.5 TTS (Text-to-Speech) capabilities, expanding the model family into speech synthesis with natural-sounding voice output.",
    highlights: [
      "High-quality text-to-speech synthesis",
      "Multiple voice styles and languages",
      "Low latency real-time speech generation",
      "Integrated with the MiMo V2.5 model family",
    ],
    url: "https://platform.xiaomimimo.com/docs/en-US/news/v2.5-tts-release",
  },
]

export function getCategoryColor(category: NewsEntry["category"]): string {
  switch (category) {
    case "release":
      return "text-green-500 bg-green-500/10"
    case "update":
      return "text-blue-500 bg-blue-500/10"
    case "announcement":
      return "text-purple-500 bg-purple-500/10"
    default:
      return "text-muted-foreground bg-muted"
  }
}

export function getBadgeVariant(
  category: NewsEntry["category"]
): "default" | "secondary" | "outline" {
  switch (category) {
    case "release":
      return "default"
    case "update":
      return "secondary"
    case "announcement":
      return "outline"
    default:
      return "outline"
  }
}

import type { OpenRouterModel, OpenRouterResponse } from "@/types"

const OPENROUTER_BASE_URL =
  import.meta.env.VITE_OPENROUTER_BASE_URL || "https://openrouter.ai/api/v1"

// Xiaomi model IDs on OpenRouter
const XIAOMI_MODEL_IDS = [
  "xiaomi/mimo-v2.5-pro",
  "xiaomi/mimo-v2.5",
  "xiaomi/mimo-v2-omni",
  "xiaomi/mimo-v2-pro",
  "xiaomi/mimo-v2-flash",
]

export async function fetchXiaomiModels(): Promise<OpenRouterModel[]> {
  try {
    const response = await fetch(`${OPENROUTER_BASE_URL}/models`)

    if (!response.ok) {
      throw new Error(`OpenRouter API error: ${response.status}`)
    }

    const data: OpenRouterResponse = await response.json()

    // Filter for Xiaomi models only
    const xiaomiModels = data.data.filter((model) =>
      XIAOMI_MODEL_IDS.some((id) => model.id.includes(id))
    )

    return xiaomiModels
  } catch (error) {
    console.error("Error fetching OpenRouter models:", error)
    throw error
  }
}

export async function fetchModelById(
  modelId: string
): Promise<OpenRouterModel | null> {
  try {
    const response = await fetch(`${OPENROUTER_BASE_URL}/models/${modelId}`)

    if (!response.ok) {
      if (response.status === 404) {
        return null
      }
      throw new Error(`OpenRouter API error: ${response.status}`)
    }

    const data = await response.json()
    return data.data || data
  } catch (error) {
    console.error(`Error fetching model ${modelId}:`, error)
    throw error
  }
}

/**
 * Format OpenRouter price (per-token string) to per-million-token display.
 * OpenRouter returns price per token, e.g. "0.000001" = $1.00/M tokens
 */
export function formatPrice(pricePerToken: string): string {
  const perToken = parseFloat(pricePerToken)
  if (isNaN(perToken) || perToken === 0) return "$0"

  const perMillion = perToken * 1_000_000

  if (perMillion < 0.01) return `$${perMillion.toFixed(4)}`
  if (perMillion < 1) return `$${perMillion.toFixed(2)}`
  return `$${perMillion.toFixed(2)}`
}

export function formatContextLength(contextLength: number): string {
  if (contextLength >= 1_000_000) {
    return `${(contextLength / 1_000_000).toFixed(0)}M`
  }
  if (contextLength >= 1_000) {
    return `${(contextLength / 1_000).toFixed(0)}K`
  }
  return contextLength.toString()
}

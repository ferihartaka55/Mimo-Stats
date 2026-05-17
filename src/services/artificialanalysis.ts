import type { ArtificialAnalysisModel } from "@/types"

const AA_BASE_URL = import.meta.env.VITE_AA_BASE_URL || "/api/aa"

// ─────────────────────────────────────────────────────────────────────────────
// Raw API types matching the actual AA v2 response
// ─────────────────────────────────────────────────────────────────────────────

interface AAModelCreator {
  id: string
  name: string
  slug: string
}

interface AAEvaluations {
  artificial_analysis_intelligence_index?: number
  artificial_analysis_coding_index?: number
  artificial_analysis_math_index?: number
  mmlu_pro?: number
  gpqa?: number
  hle?: number
  livecodebench?: number
  scicode?: number
  math_500?: number
  aime?: number
  [key: string]: number | undefined
}

interface AAPricing {
  price_1m_blended_3_to_1?: number
  price_1m_input_tokens?: number
  price_1m_output_tokens?: number
}

interface AARawModel {
  id: string
  name: string
  slug: string
  model_creator: AAModelCreator
  evaluations: AAEvaluations
  pricing: AAPricing
  median_output_tokens_per_second?: number
  median_time_to_first_token_seconds?: number
}

interface AAResponse {
  status: number
  prompt_options?: {
    parallel_queries: number
    prompt_length: string
  }
  data: AARawModel[]
}

// ─────────────────────────────────────────────────────────────────────────────
// MiMo model slugs to filter for
// ─────────────────────────────────────────────────────────────────────────────

const MIMO_SLUGS = ["mimo"]

function normalizeModel(raw: AARawModel): ArtificialAnalysisModel {
  const evals = raw.evaluations
  const pricing = raw.pricing

  return {
    id: raw.id,
    name: raw.name,
    slug: raw.slug,
    creator: raw.model_creator.name,
    intelligenceIndex: evals.artificial_analysis_intelligence_index ?? 0,
    codingIndex: evals.artificial_analysis_coding_index ?? 0,
    mathIndex: evals.artificial_analysis_math_index ?? 0,
    mmluPro: evals.mmlu_pro ?? 0,
    gpqa: evals.gpqa ?? 0,
    hle: evals.hle ?? 0,
    liveCodeBench: evals.livecodebench ?? 0,
    sciCode: evals.scicode ?? 0,
    math500: evals.math_500 ?? 0,
    aime: evals.aime ?? 0,
    price1mInput: pricing.price_1m_input_tokens ?? 0,
    price1mOutput: pricing.price_1m_output_tokens ?? 0,
    price1mBlended: pricing.price_1m_blended_3_to_1 ?? 0,
    tokensPerSecond: raw.median_output_tokens_per_second ?? 0,
    timeToFirstToken: raw.median_time_to_first_token_seconds ?? 0,
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Public API
// ─────────────────────────────────────────────────────────────────────────────

export async function fetchAllModels(): Promise<ArtificialAnalysisModel[]> {
  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    }

    const apiKey = import.meta.env.VITE_AA_API_KEY
    if (apiKey) {
      headers["x-api-key"] = apiKey
    }

    const response = await fetch(`${AA_BASE_URL}/data/llms/models`, {
      headers,
    })

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error("Invalid or missing Artificial Analysis API key")
      }
      if (response.status === 429) {
        throw new Error(
          "Artificial Analysis API rate limit exceeded (1000/day)"
        )
      }
      throw new Error(`Artificial Analysis API error: ${response.status}`)
    }

    const data: AAResponse = await response.json()
    return data.data.map(normalizeModel)
  } catch (error) {
    console.error("Error fetching Artificial Analysis data:", error)
    throw error
  }
}

export async function fetchMiMoModels(): Promise<ArtificialAnalysisModel[]> {
  const allModels = await fetchAllModels()
  return allModels.filter((m) => {
    const slug = m.slug.toLowerCase()
    const name = m.name.toLowerCase()
    const creator = m.creator.toLowerCase()
    return (
      MIMO_SLUGS.some((s) => slug.includes(s)) ||
      MIMO_SLUGS.some((s) => name.includes(s)) ||
      creator.includes("xiaomi")
    )
  })
}

export async function fetchModelBySlug(
  slug: string
): Promise<ArtificialAnalysisModel | null> {
  try {
    const allModels = await fetchAllModels()
    return allModels.find((m) => m.slug === slug) ?? null
  } catch (error) {
    console.error(`Error fetching AA model ${slug}:`, error)
    throw error
  }
}

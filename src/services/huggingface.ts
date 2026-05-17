import type { HuggingFaceModel } from "@/types"

const HF_BASE_URL =
  import.meta.env.VITE_HF_BASE_URL || "https://huggingface.co/api"

// Xiaomi MiMo model repos on HuggingFace
const MIMO_MODEL_REPOS = [
  "XiaomiMiMo/MiMo-V2.5-Pro",
  "XiaomiMiMo/MiMo-V2.5",
  "XiaomiMiMo/MiMo-V2-Flash",
  "XiaomiMiMo/MiMo-V2.5-ASR",
  "XiaomiMiMo/MiMo-Embodied-7B",
]

export async function fetchHuggingFaceModels(): Promise<HuggingFaceModel[]> {
  try {
    const models = await Promise.all(
      MIMO_MODEL_REPOS.map(async (repo) => {
        try {
          const response = await fetch(`${HF_BASE_URL}/models/${repo}`)

          if (!response.ok) {
            console.warn(`Failed to fetch ${repo}: ${response.status}`)
            return null
          }

          const data = await response.json()
          return data as HuggingFaceModel
        } catch (error) {
          console.warn(`Error fetching ${repo}:`, error)
          return null
        }
      })
    )

    return models.filter((model): model is HuggingFaceModel => model !== null)
  } catch (error) {
    console.error("Error fetching HuggingFace models:", error)
    throw error
  }
}

export async function fetchModelInfo(
  repo: string
): Promise<HuggingFaceModel | null> {
  try {
    const response = await fetch(`${HF_BASE_URL}/models/${repo}`)

    if (!response.ok) {
      if (response.status === 404) {
        return null
      }
      throw new Error(`HuggingFace API error: ${response.status}`)
    }

    const data = await response.json()
    return data as HuggingFaceModel
  } catch (error) {
    console.error(`Error fetching model info for ${repo}:`, error)
    throw error
  }
}

export async function fetchOrgModels(
  org: string = "XiaomiMiMo"
): Promise<HuggingFaceModel[]> {
  try {
    const response = await fetch(`${HF_BASE_URL}/models?author=${org}`)

    if (!response.ok) {
      throw new Error(`HuggingFace API error: ${response.status}`)
    }

    const data = await response.json()
    return data as HuggingFaceModel[]
  } catch (error) {
    console.error(`Error fetching org models for ${org}:`, error)
    throw error
  }
}

export function formatDownloads(downloads: number): string {
  if (downloads >= 1_000_000) {
    return `${(downloads / 1_000_000).toFixed(1)}M`
  }
  if (downloads >= 1_000) {
    return `${(downloads / 1_000).toFixed(1)}k`
  }
  return downloads.toString()
}

export function getRepoUrl(repo: string): string {
  return `https://huggingface.co/${repo}`
}

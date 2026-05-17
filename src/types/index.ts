// ─────────────────────────────────────────────────────────────────────────────
// Model Types
// ─────────────────────────────────────────────────────────────────────────────

export interface MiMoModel {
  id: string
  name: string
  params: string
  context: string
  inputPrice: string
  outputPrice: string
  tokensProcessed: string
  badge: string
  badgeVariant: "default" | "secondary" | "destructive" | "outline"
  description: string
  features: string[]
  hfDownloads: string
  hfLikes: number
  released: string
  license: string
  hfRepo: string
}

// ─────────────────────────────────────────────────────────────────────────────
// OpenRouter Types
// ─────────────────────────────────────────────────────────────────────────────

export interface OpenRouterModel {
  id: string
  name: string
  description: string
  pricing: {
    prompt: string
    completion: string
  }
  context_length: number
  architecture: {
    modality: string
    tokenizer: string
    instruct_type: string | null
  }
  top_provider: {
    max_completion_tokens: number
    is_moderated: boolean
  }
  per_request_limits: {
    prompt_tokens: string
    completion_tokens: string
  }
}

export interface OpenRouterResponse {
  data: OpenRouterModel[]
}

// ─────────────────────────────────────────────────────────────────────────────
// HuggingFace Types
// ─────────────────────────────────────────────────────────────────────────────

export interface HuggingFaceModel {
  id: string
  modelId: string
  author: string
  sha: string
  lastModified: string
  private: boolean
  disabled: boolean
  gated: boolean
  pipeline_tag: string
  tags: string[]
  downloads: number
  downloadsAllTime: number
  likes: number
  library_name: string
  model_card: {
    license: string
    language: string[]
    datasets: string[]
    metrics: string[]
  }
}

export interface HuggingFaceModelsResponse {
  models: HuggingFaceModel[]
  numItemsTotal: number
}

// ─────────────────────────────────────────────────────────────────────────────
// Artificial Analysis Types
// ─────────────────────────────────────────────────────────────────────────────

export interface ArtificialAnalysisModel {
  id: string
  name: string
  slug: string
  creator: string
  // Evaluation scores (0–100 or 0–1 depending on benchmark)
  intelligenceIndex: number
  codingIndex: number
  mathIndex: number
  mmluPro: number
  gpqa: number
  hle: number
  liveCodeBench: number
  sciCode: number
  math500: number
  aime: number
  // Pricing ($USD per 1M tokens)
  price1mInput: number
  price1mOutput: number
  price1mBlended: number
  // Performance
  tokensPerSecond: number
  timeToFirstToken: number
}

// ─────────────────────────────────────────────────────────────────────────────
// PinchBench Types
// ─────────────────────────────────────────────────────────────────────────────

export interface PinchBenchEntry {
  model: string
  bestScore: number
  avgScore: number
  badges: string[]
  provider: string
  isXiaomi: boolean
}

export interface PinchBenchData {
  models: PinchBenchEntry[]
  totalModels: number
  totalTasks: number
  totalRuns: number
}

// ─────────────────────────────────────────────────────────────────────────────
// LLM Stats Types
// ─────────────────────────────────────────────────────────────────────────────

export interface LLMStatsModel {
  name: string
  releaseDate: string
  creator: string
  parameters: string
  license: string
  description: string
  benchmarks: {
    name: string
    score: number
    rank: number
  }[]
}

// ─────────────────────────────────────────────────────────────────────────────
// ClawEval Types
// ─────────────────────────────────────────────────────────────────────────────

export interface ClawEvalModel {
  model: string
  score: number
  rank: number
  category: string
  description: string
}

// ─────────────────────────────────────────────────────────────────────────────
// Common Types
// ─────────────────────────────────────────────────────────────────────────────

export interface LoadingState {
  isLoading: boolean
  error: string | null
  lastUpdated: Date | null
}

export interface DataState<T> extends LoadingState {
  data: T | null
}

export type DataProvider =
  | "openrouter"
  | "huggingface"
  | "artificial-analysis"
  | "pinchbench"
  | "llm-stats"
  | "claw-eval"

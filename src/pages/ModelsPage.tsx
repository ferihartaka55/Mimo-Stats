import { useDataContext } from "@/context"
import {
  SectionHeader,
  LoadingSpinner,
  ErrorDisplay,
} from "@/components/shared"
import { ModelGrid } from "@/components/models"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { formatPrice, formatContextLength } from "@/services/openrouter"
import { formatDownloads, getRepoUrl } from "@/services/huggingface"
import {
  ArrowSquareOut,
  DownloadSimple,
  Heart,
  Books,
} from "@phosphor-icons/react"

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Extract a rough parameter count from the model description string.
 * Looks for patterns like "70B", "7B", "1.5B", etc.
 */
function parseParams(description: string): string {
  const match = description.match(/(\d+\.?\d*)\s*[Bb](?:illion)?/)
  if (match) return `${match[1]}B`
  return "—"
}

const PIPELINE_COLORS: Record<string, string> = {
  "text-generation": "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  "text2text-generation":
    "bg-purple-500/10 text-purple-600 dark:text-purple-400",
  "automatic-speech-recognition":
    "bg-green-500/10 text-green-600 dark:text-green-400",
  "image-text-to-text": "bg-orange-500/10 text-orange-600 dark:text-orange-400",
  "visual-question-answering":
    "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
  "depth-estimation": "bg-pink-500/10 text-pink-600 dark:text-pink-400",
  robotics: "bg-red-500/10 text-red-600 dark:text-red-400",
}

function getPipelineColor(pipeline: string): string {
  return PIPELINE_COLORS[pipeline] || "bg-muted text-muted-foreground"
}

// ─────────────────────────────────────────────────────────────────────────────
// ModelsPage
// ─────────────────────────────────────────────────────────────────────────────

export default function ModelsPage() {
  const {
    openRouterModels,
    huggingFaceModels,
    isOpenRouterLoading,
    isHuggingFaceLoading,
    openRouterError,
    huggingFaceError,
    refetchOpenRouter,
    refetchHuggingFace,
  } = useDataContext()

  // Build a lookup from HuggingFace data for the table
  const hfLookup = new Map((huggingFaceModels ?? []).map((m) => [m.id, m]))

  // Map OpenRouter IDs → HuggingFace repo IDs for cross-referencing
  const orToHf: Record<string, string> = {
    "mimo-v2.5-pro": "XiaomiMiMo/MiMo-V2.5-Pro",
    "mimo-v2.5": "XiaomiMiMo/MiMo-V2.5",
    "mimo-v2-flash": "XiaomiMiMo/MiMo-V2-Flash",
    "mimo-v2-omni": "XiaomiMiMo/MiMo-V2.5-ASR",
    "mimo-v2-pro": "XiaomiMiMo/MiMo-V2.5-Pro",
  }

  function getHfForModel(modelId: string) {
    const key = Object.keys(orToHf).find((k) => modelId.includes(k))
    if (!key) return null
    return hfLookup.get(orToHf[key]) ?? null
  }

  return (
    <div className="space-y-10">
      {/* ── OpenRouter Section ──────────────────────────────────────────── */}
      <section className="space-y-6">
        <SectionHeader
          title="Model Lineup"
          description="5 Xiaomi MiMo models available on OpenRouter"
        />

        {isOpenRouterLoading ? (
          <LoadingSpinner text="Loading models from OpenRouter..." />
        ) : openRouterError ? (
          <ErrorDisplay error={openRouterError} retry={refetchOpenRouter} />
        ) : (
          <Tabs defaultValue="cards">
            <TabsList variant="line">
              <TabsTrigger value="cards">Cards</TabsTrigger>
              <TabsTrigger value="table">Table</TabsTrigger>
            </TabsList>

            {/* ── Cards Tab ────────────────────────────────────────────── */}
            <TabsContent value="cards" className="mt-4">
              <ModelGrid
                models={openRouterModels}
                hfModels={huggingFaceModels}
                isLoading={isOpenRouterLoading}
                error={openRouterError}
                onRetry={refetchOpenRouter}
              />
            </TabsContent>

            {/* ── Table Tab ────────────────────────────────────────────── */}
            <TabsContent value="table" className="mt-4">
              <Card>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Model</TableHead>
                      <TableHead>Params</TableHead>
                      <TableHead>Context</TableHead>
                      <TableHead className="text-right">Input $/M</TableHead>
                      <TableHead className="text-right">Output $/M</TableHead>
                      <TableHead>Modality</TableHead>
                      <TableHead className="text-right">HF Downloads</TableHead>
                      <TableHead className="text-right">HF Likes</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {openRouterModels?.map((model) => {
                      const hf = getHfForModel(model.id)
                      return (
                        <TableRow key={model.id}>
                          <TableCell>
                            <div className="flex flex-col">
                              <span className="font-medium">{model.name}</span>
                              <span className="text-[10px] text-muted-foreground">
                                {model.id}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className="font-heading font-medium">
                              {parseParams(model.description)}
                            </span>
                          </TableCell>
                          <TableCell>
                            <span className="font-heading font-medium">
                              {formatContextLength(model.context_length)}
                            </span>
                          </TableCell>
                          <TableCell className="text-right">
                            <span className="font-heading font-medium">
                              {formatPrice(model.pricing.prompt)}
                            </span>
                          </TableCell>
                          <TableCell className="text-right">
                            <span className="font-heading font-medium">
                              {formatPrice(model.pricing.completion)}
                            </span>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className="text-[10px]">
                              {model.architecture.modality}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <span className="font-heading font-medium">
                              {hf ? formatDownloads(hf.downloads) : "—"}
                            </span>
                          </TableCell>
                          <TableCell className="text-right">
                            <span className="font-heading font-medium">
                              {hf ? hf.likes : "—"}
                            </span>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </Card>
            </TabsContent>
          </Tabs>
        )}
      </section>

      <Separator />

      {/* ── HuggingFace Section ─────────────────────────────────────────── */}
      <section className="space-y-6">
        <SectionHeader
          title="HuggingFace Models"
          description="All XiaomiMiMo models on HuggingFace"
        />

        {isHuggingFaceLoading ? (
          <LoadingSpinner text="Loading models from HuggingFace..." />
        ) : huggingFaceError ? (
          <ErrorDisplay error={huggingFaceError} retry={refetchHuggingFace} />
        ) : !huggingFaceModels || huggingFaceModels.length === 0 ? (
          <div className="py-8 text-center text-sm text-muted-foreground">
            No XiaomiMiMo models found on HuggingFace.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {huggingFaceModels.map((hf) => (
              <Card key={hf.id}>
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <CardTitle className="truncate text-sm">
                        {hf.modelId ?? hf.id.split("/").pop()}
                      </CardTitle>
                      <CardDescription className="mt-1">
                        {hf.id}
                      </CardDescription>
                    </div>
                    <a
                      href={getRepoUrl(hf.id)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <ArrowSquareOut className="size-4" weight="bold" />
                    </a>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {/* Pipeline Tag */}
                    {hf.pipeline_tag && (
                      <Badge
                        variant="outline"
                        className={`text-[10px] ${getPipelineColor(hf.pipeline_tag)}`}
                      >
                        {hf.pipeline_tag}
                      </Badge>
                    )}

                    {/* Stats Row */}
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <span className="text-muted-foreground">Downloads</span>
                        <p className="flex items-center gap-1 font-heading font-medium">
                          <DownloadSimple
                            className="size-3 text-muted-foreground"
                            weight="bold"
                          />
                          {formatDownloads(hf.downloads)}
                        </p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Likes</span>
                        <p className="flex items-center gap-1 font-heading font-medium">
                          <Heart
                            className="size-3 text-muted-foreground"
                            weight="bold"
                          />
                          {hf.likes}
                        </p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Library</span>
                        <p className="flex items-center gap-1 text-xs font-medium">
                          <Books
                            className="size-3 text-muted-foreground"
                            weight="bold"
                          />
                          {hf.library_name ?? "—"}
                        </p>
                      </div>
                    </div>

                    {/* Tags */}
                    {hf.tags && hf.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 border-t pt-3">
                        {hf.tags.slice(0, 6).map((tag) => (
                          <Badge
                            key={tag}
                            variant="secondary"
                            className="text-[9px]"
                          >
                            {tag}
                          </Badge>
                        ))}
                        {hf.tags.length > 6 && (
                          <Badge variant="secondary" className="text-[9px]">
                            +{hf.tags.length - 6}
                          </Badge>
                        )}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

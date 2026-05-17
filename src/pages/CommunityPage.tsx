import { useDataContext } from "@/context"
import { SectionHeader } from "@/components/shared"
import { Separator } from "@/components/ui/separator"
import {
  CommunityStats,
  CommunityModelGrid,
  ResourceGrid,
} from "@/components/community"
import { DownloadsChart } from "@/components/charts"

export default function CommunityPage() {
  const {
    huggingFaceModels,
    isHuggingFaceLoading,
    huggingFaceError,
    refetchHuggingFace,
  } = useDataContext()

  return (
    <div className="space-y-10">
      {/* ── Header Section ────────────────────────────────────────────── */}
      <section className="space-y-4">
        <SectionHeader
          title="Community"
          description="Xiaomi MiMo community adoption and engagement metrics"
        />

        <CommunityStats
          models={huggingFaceModels}
          isLoading={isHuggingFaceLoading}
        />
        <div className="mt-6">
          <DownloadsChart models={huggingFaceModels} />
        </div>
      </section>

      <Separator />

      {/* ── Model Cards ───────────────────────────────────────────────── */}
      <section className="space-y-6">
        <SectionHeader
          title="HuggingFace Models"
          description="All XiaomiMiMo models ranked by community downloads"
        />

        <CommunityModelGrid
          models={huggingFaceModels ?? []}
          isLoading={isHuggingFaceLoading}
          error={huggingFaceError}
          onRetry={refetchHuggingFace}
        />
      </section>

      <Separator />

      {/* ── Resources ─────────────────────────────────────────────────── */}
      <section className="space-y-6">
        <SectionHeader
          title="Resources"
          description="Official links and community resources"
        />

        <ResourceGrid />
      </section>
    </div>
  )
}

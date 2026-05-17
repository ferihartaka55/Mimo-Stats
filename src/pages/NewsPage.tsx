import { SectionHeader } from "@/components/shared"
import { NewsGrid } from "@/components/news"
import { ArrowSquareOut } from "@phosphor-icons/react"

// ─────────────────────────────────────────────────────────────────────────────
// NewsPage
// ─────────────────────────────────────────────────────────────────────────────

export default function NewsPage() {
  return (
    <div className="space-y-10">
      {/* ── News Feed ──────────────────────────────────────────────────── */}
      <section className="space-y-6">
        <SectionHeader
          title="Latest News"
          description="Sourced from the official Xiaomi MiMo platform"
        />

        <NewsGrid />
      </section>
      {/* ── View More ──────────────────────────────────────────────────── */}
      <section className="flex justify-center">
        <a
          href="https://platform.xiaomimimo.com/docs/en-US/news"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          View All News
          <ArrowSquareOut className="size-4" weight="bold" />
        </a>
      </section>
    </div>
  )
}

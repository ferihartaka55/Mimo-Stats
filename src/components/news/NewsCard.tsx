import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ArrowSquareOut } from "@phosphor-icons/react"
import type { NewsEntry } from "./data"
import { getCategoryColor, getBadgeVariant } from "./data"

// ─────────────────────────────────────────────────────────────────────────────
// NewsCard
// ─────────────────────────────────────────────────────────────────────────────

interface NewsCardProps {
  entry: NewsEntry
}

export function NewsCard({ entry }: NewsCardProps) {
  const colorClass = getCategoryColor(entry.category)
  const badgeVariant = getBadgeVariant(entry.category)

  return (
    <article className="group border-b pb-8 last:border-b-0 last:pb-0">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <Badge variant={badgeVariant} className="text-[10px]">
              {entry.badge}
            </Badge>
            <span className="text-[11px] text-muted-foreground">
              {new Date(entry.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>
          <h3 className="font-heading text-base font-semibold tracking-tight">
            {entry.title}
          </h3>
        </div>
        <a
          href={entry.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          Source
          <ArrowSquareOut className="size-3" weight="bold" />
        </a>
      </div>

      {/* Description */}
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {entry.description}
      </p>

      {/* Highlights */}
      {entry.highlights.length > 0 && (
        <div className="mt-4">
          <h4 className="mb-2 text-xs font-medium text-muted-foreground">
            Key Highlights
          </h4>
          <ul className="space-y-1.5">
            {entry.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2 text-sm">
                <span
                  className={`mt-1.5 size-1.5 shrink-0 rounded-full ${colorClass.split(" ")[0]} bg-current`}
                  style={{ backgroundColor: "currentColor" }}
                />
                <span className="text-muted-foreground">{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <Separator className="mt-8" />
    </article>
  )
}

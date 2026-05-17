import { NewsCard } from "./NewsCard"
import { newsEntries } from "./data"

// ─────────────────────────────────────────────────────────────────────────────
// NewsGrid
// ─────────────────────────────────────────────────────────────────────────────

export function NewsGrid() {
  return (
    <div className="space-y-0">
      {newsEntries.map((entry) => (
        <NewsCard key={entry.id} entry={entry} />
      ))}
    </div>
  )
}

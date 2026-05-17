import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { highlightData } from "./data"

// ─────────────────────────────────────────────────────────────────────────────
// HighlightGrid Component
// ─────────────────────────────────────────────────────────────────────────────

export function HighlightGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {highlightData.map((item) => {
        const Icon = item.icon
        return (
          <Card key={item.title} size="sm">
            <CardHeader>
              <div className="mb-2 flex items-center gap-2">
                <div
                  className={`flex size-7 items-center justify-center ${item.bg}`}
                >
                  <Icon
                    className={`size-3.5 ${item.color}`}
                    weight="bold"
                  />
                </div>
                <Badge variant="outline" className="text-[10px]">
                  {item.badge}
                </Badge>
              </div>
              <CardTitle className="text-sm">{item.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{item.description}</CardDescription>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}

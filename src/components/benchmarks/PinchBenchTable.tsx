import { ScoreBar, ProviderBadge } from "@/components/shared"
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
import { Trophy, ArrowSquareOut } from "@phosphor-icons/react"
import { pinchBenchData, extractModelName } from "./data"
import type { PinchBenchEntry } from "@/types"

// ─────────────────────────────────────────────────────────────────────────────
// PinchBenchTable Component
// ─────────────────────────────────────────────────────────────────────────────

export function PinchBenchTable() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="size-4 text-orange-500" weight="fill" />
              PinchBench Agentic Benchmark
            </CardTitle>
            <CardDescription>
              Agentic task performance across multiple categories. Xiaomi models
              highlighted.
            </CardDescription>
          </div>
          <a
            href="https://pinchbench.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            Source
            <ArrowSquareOut className="size-3" weight="bold" />
          </a>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">#</TableHead>
              <TableHead>Model</TableHead>
              <TableHead>Provider</TableHead>
              <TableHead>Best Score</TableHead>
              <TableHead className="text-right">Avg Score</TableHead>
              <TableHead>Category Badges</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pinchBenchData.map((item: PinchBenchEntry, index: number) => (
              <TableRow
                key={item.model}
                className={
                  item.isXiaomi ? "bg-orange-500/5 dark:bg-orange-500/10" : ""
                }
              >
                <TableCell>
                  <span className="font-heading font-medium">{index + 1}</span>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium">
                      {extractModelName(item.model)}
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      {item.model}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <ProviderBadge provider={item.provider} />
                </TableCell>
                <TableCell>
                  <ScoreBar value={item.bestScore} />
                </TableCell>
                <TableCell className="text-right">
                  <span className="font-heading font-medium">
                    {item.avgScore}%
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {item.badges.map((badge) => (
                      <Badge
                        key={badge}
                        variant="outline"
                        className="text-[10px]"
                      >
                        {badge}
                      </Badge>
                    ))}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

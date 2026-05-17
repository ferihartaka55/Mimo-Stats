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
import type { OpenRouterModel } from "@/types"
import { formatPrice, formatContextLength } from "@/services/openrouter"
import { ArrowSquareOut, CurrencyDollar } from "@phosphor-icons/react"
import { LoadingSpinner, ErrorDisplay } from "@/components/shared"
import { extractModelName, getModelBadge } from "./data"

// ─────────────────────────────────────────────────────────────────────────────
// Props
// ─────────────────────────────────────────────────────────────────────────────

interface PricingTableProps {
  models: OpenRouterModel[] | null
  isLoading: boolean
  error: Error | null
  onRetry?: () => Promise<void>
}

// ─────────────────────────────────────────────────────────────────────────────
// PricingTable
// ─────────────────────────────────────────────────────────────────────────────

export function PricingTable({
  models,
  isLoading,
  error,
  onRetry,
}: PricingTableProps) {
  if (isLoading) {
    return (
      <Card>
        <CardContent>
          <LoadingSpinner text="Loading pricing data from OpenRouter..." />
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card>
        <CardContent>
          <ErrorDisplay error={error} retry={onRetry} />
        </CardContent>
      </Card>
    )
  }

  if (!models || models.length === 0) {
    return (
      <Card>
        <CardContent>
          <p className="py-8 text-center text-sm text-muted-foreground">
            No pricing data available.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <CurrencyDollar
                className="size-4 text-emerald-500"
                weight="fill"
              />
              OpenRouter Pricing
            </CardTitle>
            <CardDescription>
              Current token pricing for all Xiaomi MiMo models
            </CardDescription>
          </div>
          <a
            href="https://openrouter.ai/xiaomi"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            View on OpenRouter
            <ArrowSquareOut className="size-3" weight="bold" />
          </a>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Model</TableHead>
              <TableHead className="text-right">Input $/M</TableHead>
              <TableHead className="text-right">Output $/M</TableHead>
              <TableHead>Context</TableHead>
              <TableHead>Modality</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {models.map((model) => {
              const badge = getModelBadge(model.id)
              return (
                <TableRow key={model.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="flex flex-col">
                        <span className="font-medium">{model.name}</span>
                        <span className="text-[10px] text-muted-foreground">
                          {extractModelName(model.id)}
                        </span>
                      </div>
                      <Badge variant={badge.variant} className="text-[10px]">
                        {badge.label}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <span className="font-heading font-medium tabular-nums">
                      {formatPrice(model.pricing.prompt)}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <span className="font-heading font-medium tabular-nums">
                      {formatPrice(model.pricing.completion)}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="font-heading font-medium tabular-nums">
                      {formatContextLength(model.context_length)}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-[10px]">
                      {model.architecture.modality}
                    </Badge>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

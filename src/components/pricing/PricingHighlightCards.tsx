import { useMemo } from "react"
import { useDataContext } from "@/context"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { formatPrice, formatContextLength } from "@/services/openrouter"
import { CurrencyDollar, Lightning, Crown } from "@phosphor-icons/react"

// ─────────────────────────────────────────────────────────────────────────────
// PricingHighlightCards — fully dynamic from live API data
// ─────────────────────────────────────────────────────────────────────────────

export function PricingHighlightCards() {
  const { openRouterModels, artificialAnalysisData } = useDataContext()

  const cards = useMemo(() => {
    const result: {
      icon: typeof CurrencyDollar
      title: string
      model: string
      value: string
      description: string
      color: string
      bg: string
      badge: string
    }[] = []

    // ── Best Value: cheapest input price from OpenRouter ──
    if (openRouterModels && openRouterModels.length > 0) {
      const best = openRouterModels.reduce((cheapest, model) => {
        const price = parseFloat(model.pricing.prompt)
        const cheapestPrice = parseFloat(cheapest.pricing.prompt)
        return price < cheapestPrice ? model : cheapest
      }, openRouterModels[0])

      result.push({
        icon: CurrencyDollar,
        title: "Best Value",
        model: best.name,
        value: `${formatPrice(best.pricing.prompt)}/${formatPrice(best.pricing.completion)}`,
        description: "per million tokens",
        color: "text-emerald-500",
        bg: "bg-emerald-500/10",
        badge: "Budget Friendly",
      })
    }

    // ── Most Popular: model with largest context window from OpenRouter ──
    if (openRouterModels && openRouterModels.length > 0) {
      const biggest = openRouterModels.reduce((largest, model) => {
        return model.context_length > largest.context_length ? model : largest
      }, openRouterModels[0])

      result.push({
        icon: Lightning,
        title: "Largest Context",
        model: biggest.name,
        value: formatContextLength(biggest.context_length),
        description: "context window",
        color: "text-amber-500",
        bg: "bg-amber-500/10",
        badge: "High Capacity",
      })
    }

    // ── Best Performance: highest intelligence index from AA ──
    if (artificialAnalysisData && artificialAnalysisData.length > 0) {
      const top = artificialAnalysisData.reduce((best, model) => {
        return model.intelligenceIndex > best.intelligenceIndex ? model : best
      }, artificialAnalysisData[0])

      result.push({
        icon: Crown,
        title: "Best Performance",
        model: top.name,
        value: `${top.intelligenceIndex}`,
        description: "intelligence index",
        color: "text-purple-500",
        bg: "bg-purple-500/10",
        badge: "Top Tier",
      })
    }

    return result
  }, [openRouterModels, artificialAnalysisData])

  if (cards.length === 0) return null

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <Card key={card.title}>
            <CardContent>
              <div className="flex items-start justify-between">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <div
                      className={`flex size-8 items-center justify-center ${card.bg}`}
                    >
                      <Icon className={`size-4 ${card.color}`} weight="fill" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">
                        {card.title}
                      </p>
                      <p className="font-heading text-sm font-semibold">
                        {card.model}
                      </p>
                    </div>
                  </div>
                  <p className="mt-2 font-heading text-xl font-bold tabular-nums">
                    {card.value}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {card.description}
                  </p>
                </div>
                <Badge variant="outline" className="shrink-0 text-[10px]">
                  {card.badge}
                </Badge>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}

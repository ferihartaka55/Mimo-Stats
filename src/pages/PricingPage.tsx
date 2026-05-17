import { useDataContext } from "@/context"
import { SectionHeader } from "@/components/shared"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ArrowSquareOut } from "@phosphor-icons/react"
import {
  PricingTable,
  PricingHighlightCards,
  PricingInfoCards,
} from "@/components/pricing"
import { PricingChart } from "@/components/charts"

// ─────────────────────────────────────────────────────────────────────────────
// PricingPage
// ─────────────────────────────────────────────────────────────────────────────

export default function PricingPage() {
  const {
    openRouterModels,
    isOpenRouterLoading,
    openRouterError,
    refetchOpenRouter,
  } = useDataContext()

  return (
    <div className="space-y-10">
      {/* ── Header Section ────────────────────────────────────────────── */}
      <section className="space-y-6">
        <SectionHeader
          title="Pricing Comparison"
          description="Token pricing across all MiMo models on OpenRouter"
        />

        <PricingTable
          models={openRouterModels}
          isLoading={isOpenRouterLoading}
          error={openRouterError}
          onRetry={refetchOpenRouter}
        />
        <div className="mt-6">
          <PricingChart models={openRouterModels} />
        </div>
      </section>

      {/* ── Highlight Cards ────────────────────────────── */}
      <section>
        <PricingHighlightCards />
      </section>

      <Separator />

      {/* ── How Pricing Works Section ────────────────────────────── */}
      <section className="space-y-6">
        <SectionHeader
          title="How Pricing Works"
          description="Understanding token-based pricing for LLM APIs"
        />

        <PricingInfoCards />
      </section>

      <Separator />

      {/* ── Platform Links ──────────────────────────────────────── */}
      <section className="space-y-6">
        <SectionHeader
          title="Official Platform"
          description="Xiaomi MiMo platform documentation and subscription plans"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardContent className="flex items-center justify-between pt-6">
              <div>
                <p className="text-sm font-medium">
                  Token Plans & Subscription
                </p>
                <p className="text-xs text-muted-foreground">
                  Official pricing tiers and subscription options on the MiMo
                  platform
                </p>
              </div>
              <a
                href="https://platform.xiaomimimo.com/docs/en-US/tokenplan/subscription"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                Visit
                <ArrowSquareOut className="size-3" weight="bold" />
              </a>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center justify-between pt-6">
              <div>
                <p className="text-sm font-medium">Model Updates & Changelog</p>
                <p className="text-xs text-muted-foreground">
                  Latest model version updates and release notes
                </p>
              </div>
              <a
                href="https://platform.xiaomimimo.com/docs/en-US/updates/model"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                Visit
                <ArrowSquareOut className="size-3" weight="bold" />
              </a>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}

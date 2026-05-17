import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { pricingInfoCards } from "./data"

// ─────────────────────────────────────────────────────────────────────────────
// PricingInfoCards
// ─────────────────────────────────────────────────────────────────────────────

export function PricingInfoCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {pricingInfoCards.map((info) => (
        <Card key={info.title}>
          <CardHeader>
            <div className="flex items-center gap-2">
              <info.icon className={`size-4 ${info.color}`} weight="fill" />
              <CardTitle>{info.title}</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-xs/relaxed">
              {info.description}
            </CardDescription>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowSquareOut } from "@phosphor-icons/react"

interface ResourceCardProps {
  title: string
  description: string
  url: string
  badge: string
}

export function ResourceCard({ title, description, url, badge }: ResourceCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div>
            <CardTitle className="text-sm">{title}</CardTitle>
            <CardDescription className="mt-1">{description}</CardDescription>
          </div>
          <Badge variant="outline" className="shrink-0 text-[10px]">
            {badge}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          Visit
          <ArrowSquareOut className="size-3" weight="bold" />
        </a>
      </CardContent>
    </Card>
  )
}

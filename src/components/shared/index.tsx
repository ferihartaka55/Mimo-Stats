import type { ReactNode, ElementType } from "react"
import { Card, CardContent } from "@/components/ui/card"

// ─────────────────────────────────────────────────────────────────────────────
// StatCard
// ─────────────────────────────────────────────────────────────────────────────

interface StatCardProps {
  icon: ElementType
  label: string
  value: string
  subtext?: string
}

export function StatCard({ icon: Icon, label, value, subtext }: StatCardProps) {
  return (
    <Card size="sm">
      <CardContent className="flex items-center gap-3">
        <div className="flex size-8 shrink-0 items-center justify-center bg-muted">
          <Icon className="size-4 text-muted-foreground" weight="bold" />
        </div>
        <div className="min-w-0">
          <p className="text-muted-foreground">{label}</p>
          <p className="font-heading text-sm font-medium">{value}</p>
          {subtext && (
            <p className="text-[10px] text-muted-foreground">{subtext}</p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// ScoreBar
// ─────────────────────────────────────────────────────────────────────────────

interface ScoreBarProps {
  value: number
  max?: number
  showValue?: boolean
  size?: "sm" | "md" | "lg"
}

export function ScoreBar({
  value,
  max = 100,
  showValue = true,
  size = "md"
}: ScoreBarProps) {
  const percentage = (value / max) * 100

  const heights = {
    sm: "h-1",
    md: "h-1.5",
    lg: "h-2",
  }

  return (
    <div className="flex items-center gap-2">
      <div className={`w-24 overflow-hidden bg-muted ${heights[size]}`}>
        <div
          className="h-full bg-foreground transition-all"
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showValue && (
        <span className="font-heading text-xs font-medium tabular-nums">
          {value}%
        </span>
      )}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// ProviderBadge
// ─────────────────────────────────────────────────────────────────────────────

interface ProviderBadgeProps {
  provider: string
}

const PROVIDER_COLORS: Record<string, string> = {
  xiaomi: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
  anthropic: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
  openai: "bg-green-500/10 text-green-600 dark:text-green-400",
  deepseek: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  "z-ai": "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
  google: "bg-red-500/10 text-red-600 dark:text-red-400",
  meta: "bg-blue-600/10 text-blue-700 dark:text-blue-300",
}

export function ProviderBadge({ provider }: ProviderBadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-1.5 py-0.5 text-[10px] font-medium ${
        PROVIDER_COLORS[provider] || "bg-muted text-muted-foreground"
      }`}
    >
      {provider}
    </span>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// LoadingSpinner
// ─────────────────────────────────────────────────────────────────────────────

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg"
  text?: string
}

export function LoadingSpinner({ size = "md", text }: LoadingSpinnerProps) {
  const sizes = {
    sm: "size-4",
    md: "size-6",
    lg: "size-8",
  }

  return (
    <div className="flex flex-col items-center justify-center gap-2 py-8">
      <div
        className={`animate-spin rounded-full border-2 border-muted-foreground border-t-transparent ${sizes[size]}`}
      />
      {text && <p className="text-xs text-muted-foreground">{text}</p>}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// ErrorDisplay
// ─────────────────────────────────────────────────────────────────────────────

interface ErrorDisplayProps {
  error: Error | string
  retry?: () => void
}

export function ErrorDisplay({ error, retry }: ErrorDisplayProps) {
  const message = typeof error === "string" ? error : error.message

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-8">
      <div className="flex size-10 items-center justify-center bg-destructive/10">
        <span className="text-lg text-destructive">!</span>
      </div>
      <p className="text-sm text-muted-foreground">{message}</p>
      {retry && (
        <button
          onClick={retry}
          className="px-3 py-1.5 text-xs font-medium bg-muted hover:bg-muted/80 transition-colors"
        >
          Try Again
        </button>
      )}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// SectionHeader
// ─────────────────────────────────────────────────────────────────────────────

interface SectionHeaderProps {
  title: string
  description?: string
  action?: ReactNode
}

export function SectionHeader({ title, description, action }: SectionHeaderProps) {
  return (
    <div className="mb-6 flex items-start justify-between">
      <div>
        <h2 className="font-heading text-lg font-semibold">{title}</h2>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// ExternalLink
// ─────────────────────────────────────────────────────────────────────────────

interface ExternalLinkProps {
  href: string
  children: ReactNode
  className?: string
}

export function ExternalLink({ href, children, className = "" }: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`hover:text-foreground transition-colors ${className}`}
    >
      {children}
    </a>
  )
}

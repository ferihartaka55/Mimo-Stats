import { useState } from "react"
import { ChatPanel } from "@/components/ai"
import { Link, useLocation } from "react-router-dom"
import { useTheme } from "@/components/theme-provider"
import { Badge } from "@/components/ui/badge"
import {
  House,
  ChartBar,
  Tag,
  Users,
  Info,
  List,
  Sun,
  Moon,
  X,
  TextAlignRight,
  Newspaper,
  Sparkle,
} from "@phosphor-icons/react"

const navItems = [
  { path: "/", label: "Overview", icon: House },
  { path: "/models", label: "Models", icon: List },
  { path: "/benchmarks", label: "Benchmarks", icon: ChartBar },
  { path: "/pricing", label: "Pricing", icon: Tag },
  { path: "/community", label: "Community", icon: Users },
  { path: "/news", label: "News", icon: Newspaper },
  { path: "/about", label: "About", icon: Info },
]

export function Header() {
  const location = useLocation()
  const { theme, setTheme } = useTheme()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)

  const isDark =
    theme === "dark" ||
    (theme === "system" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches)

  function toggleTheme() {
    setTheme(isDark ? "light" : "dark")
  }

  return (
    <>
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
        <div className="mx-auto flex h-12 max-w-6xl items-center justify-between px-4">
          {/* ── Left: Logo + Desktop Nav ──────────────────────────────── */}
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2">
              <span className="font-heading text-sm font-medium">
                MiMo Stats
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden items-center gap-1 md:flex">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path
                const Icon = item.icon

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs transition-colors ${
                      isActive
                        ? "bg-muted text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Icon className="size-3.5" weight="bold" />
                    {item.label}
                  </Link>
                )
              })}
            </nav>
          </div>

          {/* ── Right: Live badge + Theme toggle + Mobile menu button ── */}
          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className="hidden text-[10px] sm:inline-flex"
            >
              <span className="mr-1 size-1.5 rounded-full bg-green-500" />
              Live Data
            </Badge>

            {/* AI chat toggle */}
            <button
              onClick={() => setChatOpen(!chatOpen)}
              className="flex size-8 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Toggle AI chat"
            >
              <Sparkle className="size-4" weight="bold" />
            </button>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="flex size-8 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
              aria-label={
                isDark ? "Switch to light mode" : "Switch to dark mode"
              }
            >
              <Sun
                className={`size-4 transition-all duration-300 ${
                  isDark
                    ? "scale-0 rotate-90 opacity-0"
                    : "scale-100 rotate-0 opacity-100"
                } absolute`}
                weight="bold"
              />
              <Moon
                className={`size-4 transition-all duration-300 ${
                  isDark
                    ? "scale-100 rotate-0 opacity-100"
                    : "scale-0 -rotate-90 opacity-0"
                }`}
                weight="bold"
              />
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex size-8 items-center justify-center text-muted-foreground transition-colors hover:text-foreground md:hidden"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="size-4" weight="bold" />
              ) : (
                <TextAlignRight className="size-4" weight="bold" />
              )}
            </button>
          </div>
        </div>

        {/* ── Mobile Navigation Drawer ───────────────────────────────── */}
        {mobileMenuOpen && (
          <div className="animate-in border-t bg-background duration-200 fade-in-0 slide-in-from-top-2 md:hidden">
            <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path
                const Icon = item.icon

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-2 px-3 py-2 text-sm transition-colors ${
                      isActive
                        ? "bg-muted text-foreground"
                        : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                    }`}
                  >
                    <Icon className="size-4" weight="bold" />
                    {item.label}
                  </Link>
                )
              })}
            </nav>
          </div>
        )}
      </header>

      {/* AI Chat Panel */}
      <ChatPanel open={chatOpen} onClose={() => setChatOpen(false)} />
    </>
  )
}

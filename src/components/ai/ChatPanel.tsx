import { useState, useRef, useEffect, useCallback } from "react"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { Button } from "@/components/ui/button"
import { useAIChat } from "@/hooks/useAIChat"
import {
  PaperPlaneTilt,
  Trash,
  X,
  Sparkle,
  Robot,
  Stop,
  User,
} from "@phosphor-icons/react"

interface ChatPanelProps {
  open: boolean
  onClose: () => void
}

export function ChatPanel({ open, onClose }: ChatPanelProps) {
  const { messages, isLoading, error, sendMessage, stop, clearChat } =
    useAIChat()
  const [input, setInput] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current
    if (textarea) {
      textarea.style.height = "auto"
      textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`
    }
  }, [input])

  const handleSend = useCallback(() => {
    const trimmed = input.trim()
    if (!trimmed || isLoading) return
    setInput("")
    sendMessage(trimmed)
  }, [input, isLoading, sendMessage])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault()
        handleSend()
      }
    },
    [handleSend]
  )

  const handleClear = useCallback(() => {
    clearChat()
    setInput("")
  }, [clearChat])

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/20 backdrop-blur-[2px] md:bg-black/10"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Slide-out panel */}
      <div
        className={`fixed top-0 right-0 z-50 flex h-svh flex-col border-l bg-background shadow-xl transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        } w-full md:w-[400px]`}
        role="dialog"
        aria-label="AI Chat"
      >
        {/* ── Header ──────────────────────────────────────────────── */}
        <div className="flex h-12 shrink-0 items-center justify-between border-b px-4">
          <div className="flex items-center gap-2">
            <Sparkle className="size-4 text-foreground" weight="bold" />
            <span className="font-heading text-sm font-medium">MiMo AI</span>
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={handleClear}
              aria-label="Clear chat"
              title="Clear chat"
            >
              <Trash className="size-3.5" weight="bold" />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={onClose}
              aria-label="Close chat"
            >
              <X className="size-3.5" weight="bold" />
            </Button>
          </div>
        </div>

        {/* ── Messages ────────────────────────────────────────────── */}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          {messages.length === 0 && (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
              <div className="flex size-10 items-center justify-center rounded-full bg-muted">
                <Robot className="size-5 text-muted-foreground" weight="bold" />
              </div>
              <div>
                <p className="text-sm font-medium">MiMo AI Assistant</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Ask me anything about MiMo models, benchmarks, or pricing.
                </p>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${
                  msg.role === "user" ? "flex-row-reverse" : "flex-row"
                }`}
              >
                {/* Avatar */}
                <div
                  className={`flex size-6 shrink-0 items-center justify-center rounded-full ${
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {msg.role === "user" ? (
                    <User className="size-3" weight="bold" />
                  ) : (
                    <Robot className="size-3" weight="bold" />
                  )}
                </div>

                {/* Bubble */}
                <div
                  className={`max-w-[85%] rounded-lg px-3 py-2 font-heading text-xs leading-relaxed ${
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground"
                  }`}
                >
                  <MessageContent content={msg.content} />
                </div>
              </div>
            ))}

            {/* Loading indicator */}
            {isLoading &&
              messages.length > 0 &&
              messages[messages.length - 1].role === "user" && (
                <div className="flex gap-2.5">
                  <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                    <Robot className="size-3" weight="bold" />
                  </div>
                  <div className="flex items-center gap-1 rounded-lg bg-muted px-3 py-2">
                    <span className="size-1.5 animate-pulse rounded-full bg-muted-foreground" />
                    <span
                      className="size-1.5 animate-pulse rounded-full bg-muted-foreground"
                      style={{ animationDelay: "150ms" }}
                    />
                    <span
                      className="size-1.5 animate-pulse rounded-full bg-muted-foreground"
                      style={{ animationDelay: "300ms" }}
                    />
                  </div>
                </div>
              )}

            {/* Error */}
            {error && (
              <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive">
                {error.message}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* ── Input ───────────────────────────────────────────────── */}
        <div className="shrink-0 border-t p-3">
          <div className="flex items-end gap-2">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about MiMo…"
              rows={1}
              disabled={isLoading}
              className="max-h-[120px] min-h-[36px] flex-1 resize-none rounded-md border border-input bg-background px-3 py-2 font-heading text-xs leading-relaxed text-foreground placeholder:text-muted-foreground focus:border-ring focus:ring-1 focus:ring-ring/50 focus:outline-none disabled:opacity-50"
            />

            {isLoading ? (
              <Button
                variant="destructive"
                size="icon-sm"
                onClick={stop}
                aria-label="Stop generation"
                title="Stop generation"
              >
                <Stop className="size-3.5" weight="bold" />
              </Button>
            ) : (
              <Button
                variant="default"
                size="icon-sm"
                onClick={handleSend}
                disabled={!input.trim()}
                aria-label="Send message"
                title="Send (Ctrl+Enter)"
              >
                <PaperPlaneTilt className="size-3.5" weight="bold" />
              </Button>
            )}
          </div>

          <p className="mt-1.5 text-[10px] text-muted-foreground">
            Ctrl+Enter to send · AI responses may be inaccurate
          </p>
        </div>
      </div>
    </>
  )
}

// ── Markdown rendering with react-markdown ───────────────────────────────
function MessageContent({ content }: { content: string }) {
  return (
    <div className="prose prose-xs dark:prose-invert max-w-none break-words">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          p: ({ children }) => (
            <p className="mb-1.5 leading-relaxed last:mb-0">{children}</p>
          ),
          strong: ({ children }) => (
            <strong className="font-semibold text-foreground">
              {children}
            </strong>
          ),
          em: ({ children }) => <em className="italic">{children}</em>,
          code: ({ className, children }) => {
            const isInline = !className
            if (isInline) {
              return (
                <code className="rounded bg-background/50 px-1 py-0.5 font-heading text-[11px]">
                  {children}
                </code>
              )
            }
            return (
              <code className="block overflow-x-auto rounded bg-background/50 p-2 font-heading text-[11px]">
                {children}
              </code>
            )
          },
          pre: ({ children }) => (
            <pre className="my-2 overflow-x-auto rounded bg-background/50 p-2">
              {children}
            </pre>
          ),
          ul: ({ children }) => (
            <ul className="my-1 list-disc space-y-0.5 pl-4">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="my-1 list-decimal space-y-0.5 pl-4">{children}</ol>
          ),
          li: ({ children }) => (
            <li className="text-xs leading-relaxed">{children}</li>
          ),
          h1: ({ children }) => (
            <h1 className="mt-2 mb-1 text-sm font-semibold">{children}</h1>
          ),
          h2: ({ children }) => (
            <h2 className="mt-2 mb-1 text-sm font-semibold">{children}</h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-1.5 mb-1 text-xs font-semibold">{children}</h3>
          ),
          hr: () => <hr className="my-2 border-border" />,
          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-2 hover:text-primary/80"
            >
              {children}
            </a>
          ),
          blockquote: ({ children }) => (
            <blockquote className="my-1.5 border-l-2 border-muted-foreground/30 pl-3 text-muted-foreground">
              {children}
            </blockquote>
          ),
          table: ({ children }) => (
            <div className="my-2 overflow-x-auto">
              <table className="w-full text-[11px]">{children}</table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="border-b border-border">{children}</thead>
          ),
          th: ({ children }) => (
            <th className="px-2 py-1 text-left font-semibold">{children}</th>
          ),
          td: ({ children }) => <td className="px-2 py-1">{children}</td>,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}

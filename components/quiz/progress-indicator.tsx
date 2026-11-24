/**
 * ProgressIndicator Component
 * GPU-accelerated progress bar with step outcome indicators
 */

"use client"

import type { QuizAnswerStatus } from "@/lib/types"
import { cn } from "@/lib/utils"

interface ProgressIndicatorProps {
  total: number
  current: number
  history?: (QuizAnswerStatus | null)[]
}

export function ProgressIndicator({ total, current, history = [] }: ProgressIndicatorProps) {
  const ratio = total > 0 ? (current + 1) / total : 0

  return (
    <div className="flex items-center gap-4">
      <span className="text-xs font-medium text-muted-foreground tabular-nums uppercase tracking-wider shrink-0">
        {current + 1} / {total}
      </span>

      <div
        role="progressbar"
        aria-valuenow={current + 1}
        aria-valuemin={1}
        aria-valuemax={Math.max(total, 1)}
        className="flex-1 h-1.5 rounded-full bg-secondary/80 overflow-hidden"
      >
        <div
          className="h-full w-full bg-primary rounded-full origin-left transition-transform duration-300 ease-(--ease-out)"
          style={{ transform: `scaleX(${ratio})` }}
        />
      </div>

      {total > 0 && (
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          {Array.from({ length: total }).map((_, idx) => {
            const status = history[idx] ?? null
            const isCurrent = idx === current && status === null
            return (
              <span
                key={idx}
                className={cn(
                  "h-2 w-2 rounded-full transition-[background-color,transform] duration-200 ease-(--ease-out)",
                  status === "correct"
                    ? "bg-emerald-500"
                    : status === "wrong"
                      ? "bg-rose-500"
                      : isCurrent
                        ? "bg-primary scale-110"
                        : "bg-border"
                )}
              />
            )
          })}
        </div>
      )}
    </div>
  )
}

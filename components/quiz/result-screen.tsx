/**
 * ResultScreen Component
 * Displays quiz completion results with a sober radial score gauge
 */

"use client"

import type { CSSProperties } from "react"
import { motion } from "framer-motion"
import { RefreshCcw, Trophy, ThumbsUp, Frown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CopyButton } from "@/components/copy-button"
import { quizResultAnimation } from "@/lib/animations"
import type { TranslationMap } from "@/components/translation-context"

interface ResultScreenProps {
  score: number
  total: number
  onReset: () => void
  t: TranslationMap
}

const RING_RADIUS = 50
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS

export function ResultScreen({ score, total, onReset, t }: ResultScreenProps) {
  const ratio = total > 0 ? score / total : 0
  const isPerfect = ratio === 1
  const isBad = ratio === 0

  const message = isPerfect ? t.quizPerfect : isBad ? t.quizBad : t.quizGood
  const Icon = isPerfect ? Trophy : isBad ? Frown : ThumbsUp
  const iconAccent = isPerfect
    ? "text-emerald-600 dark:text-emerald-400"
    : isBad
      ? "text-rose-500"
      : "text-primary"
  const ringStroke = isPerfect
    ? "stroke-emerald-500"
    : isBad
      ? "stroke-rose-500/80"
      : "stroke-primary"

  const dashOffset = RING_CIRCUMFERENCE * (1 - ratio)

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={quizResultAnimation}
      className="text-center space-y-8 py-6"
    >
      <div className="flex flex-col items-center gap-4">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-card ring-1 ring-foreground/8 shadow-xs">
          <Icon className={`h-5 w-5 ${iconAccent}`} strokeWidth={1.75} aria-hidden="true" />
        </span>

        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          {t.quizScore}
        </p>

        {/* Radial progress ring framing the score */}
        <div className="relative inline-flex items-center justify-center h-36 w-36">
          <svg
            viewBox="0 0 120 120"
            className="h-full w-full -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx="60"
              cy="60"
              r={RING_RADIUS}
              fill="none"
              strokeWidth="5"
              className="stroke-secondary"
            />
            <circle
              cx="60"
              cy="60"
              r={RING_RADIUS}
              fill="none"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
              style={{ "--ring-circumference": RING_CIRCUMFERENCE } as CSSProperties}
              className={`score-ring-progress ${ringStroke}`}
            />
          </svg>

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex items-baseline gap-1">
              <span className="text-5xl font-black tabular-nums tracking-tight leading-none text-foreground">
                {score}
              </span>
              <span className="text-xl text-muted-foreground tabular-nums leading-none">/{total}</span>
            </div>
          </div>
        </div>
      </div>

      <p className="text-lg md:text-xl text-muted-foreground max-w-md mx-auto leading-relaxed">
        {message}
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
        <Button
          onClick={onReset}
          variant={isPerfect ? "outline" : "default"}
          size="lg"
          className={`${isPerfect ? "btn-tactile" : "btn-sheen"} group/retry gap-2 px-6 w-full sm:w-auto cursor-pointer`}
        >
          <RefreshCcw
            className="h-4 w-4 transition-transform duration-300 ease-(--ease-out) group-hover/retry:-rotate-45"
            aria-hidden="true"
          />
          {t.quizRetry}
        </Button>

        <CopyButton
          text={t.shareCustomMsg}
          label={t.heroCtaShare}
          toastTitle={t.shareMsgCopied}
          toastDescription={t.shareMsgDesc}
          variant={isPerfect ? "sheen" : "outline"}
          size="lg"
          className="w-full sm:w-auto"
        />
      </div>
    </motion.div>
  )
}

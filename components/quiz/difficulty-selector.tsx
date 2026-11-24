/**
 * DifficultySelector Component
 * Game-like level select grid, replacing the stacked outline buttons
 */

"use client"

import { motion } from "framer-motion"
import { ArrowRight, Sparkles, Flame, Skull } from "lucide-react"
import { difficultyCard, difficultyGrid } from "@/lib/animations"
import { QUIZ_DIFFICULTY } from "@/lib/constants"
import type { QuizDifficulty, QuizQuestion } from "@/lib/types"
import type { TranslationMap } from "@/components/translation-context"

interface DifficultySelectorProps {
  onSelectDifficulty: (difficulty: QuizDifficulty) => void
  t: TranslationMap
  questions: QuizQuestion[]
}

type Level = {
  value: QuizDifficulty
  label: string
  count: number
  icon: typeof Sparkles
  accent: string
  accentBg: string
  accentRing: string
  hoverRing: string
}

export function DifficultySelector({ onSelectDifficulty, t, questions }: DifficultySelectorProps) {
  const counts = {
    easy:   questions.filter((q) => q.difficulty === QUIZ_DIFFICULTY.EASY).length,
    medium: questions.filter((q) => q.difficulty === QUIZ_DIFFICULTY.MEDIUM).length,
    hard:   questions.filter((q) => q.difficulty === QUIZ_DIFFICULTY.HARD).length,
  }

  const levels: Level[] = [
    {
      value: QUIZ_DIFFICULTY.EASY,
      label: t.quizEasy,
      count: counts.easy,
      icon: Sparkles,
      accent: "text-emerald-600 dark:text-emerald-400",
      accentBg: "bg-emerald-500/10",
      accentRing: "ring-emerald-500/20",
      hoverRing: "hover:ring-emerald-500/35",
    },
    {
      value: QUIZ_DIFFICULTY.MEDIUM,
      label: t.quizMedium,
      count: counts.medium,
      icon: Flame,
      accent: "text-amber-600 dark:text-amber-400",
      accentBg: "bg-amber-500/10",
      accentRing: "ring-amber-500/20",
      hoverRing: "hover:ring-amber-500/35",
    },
    {
      value: QUIZ_DIFFICULTY.HARD,
      label: t.quizHard,
      count: counts.hard,
      icon: Skull,
      accent: "text-rose-600 dark:text-rose-400",
      accentBg: "bg-rose-500/10",
      accentRing: "ring-rose-500/20",
      hoverRing: "hover:ring-rose-500/35",
    },
  ]

  return (
    <div className="space-y-10 py-2">
      <div className="text-center space-y-3">
        <h3 className="text-3xl md:text-4xl font-bold tracking-tight">{t.quizDifficultyTitle}</h3>
        <p className="text-muted-foreground text-base md:text-lg">{t.quizDesc}</p>
      </div>

      <motion.div
        className="grid sm:grid-cols-3 gap-4"
        variants={difficultyGrid}
        initial="hidden"
        animate="visible"
      >
        {levels.map((level) => {
          const Icon = level.icon
          return (
            <motion.button
              key={level.value}
              type="button"
              variants={difficultyCard}
              onClick={() => onSelectDifficulty(level.value)}
              className={`btn-tactile btn-tactile-lift group/level relative p-6 rounded-2xl text-left bg-card ring-1 ring-foreground/6 ${level.hoverRing} hover:shadow-sm focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/35 cursor-pointer overflow-hidden`}
            >
              <div className="flex items-start justify-between gap-2 mb-5">
                <div
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${level.accentBg} ${level.accent} ring-1 ${level.accentRing}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="inline-flex items-center rounded-full bg-secondary/70 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground ring-1 ring-foreground/5 tabular-nums">
                  {level.count} {t.quizQuestionsUnit}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="text-lg font-bold tracking-tight">{level.label}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 text-muted-foreground/60 transition-[transform,color] duration-200 ease-(--ease-out) group-hover/level:translate-x-0.5 group-hover/level:text-foreground"
                />
              </div>
            </motion.button>
          )
        })}
      </motion.div>
    </div>
  )
}

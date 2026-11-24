/**
 * QuestionCard Component
 * Displays a quiz question with answer options
 */

"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Check, X } from "lucide-react"
import { slideInRight } from "@/lib/animations"
import { FormattedText } from "@/components/formatted-text"
import type { QuizQuestion } from "@/lib/types"
import { cn } from "@/lib/utils"

interface QuestionCardProps {
  question: QuizQuestion
  questionIndex: number
  isAnswered: boolean
  selectedAnswer: number | null
  onAnswer: (correct: boolean, index: number) => void
}

const OPTION_LETTERS = ["A", "B", "C", "D"] as const

export function QuestionCard({
  question,
  questionIndex,
  isAnswered,
  selectedAnswer,
  onAnswer,
}: QuestionCardProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={questionIndex}
        initial="hidden"
        animate="visible"
        exit="exit"
        variants={slideInRight}
        className="space-y-8"
      >
        <h4 className="text-2xl md:text-3xl font-semibold leading-snug text-balance tracking-tight">
          {question.question}
        </h4>

        <div className="grid gap-3">
          {question.options.map((option, idx) => {
            const isCorrect = isAnswered && option.correct
            const isWrongPick = isAnswered && selectedAnswer === idx && !option.correct
            const isMutedAfterAnswer = isAnswered && !isCorrect && !isWrongPick
            const letter = OPTION_LETTERS[idx] ?? String(idx + 1)

            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onAnswer(option.correct, idx)}
                disabled={isAnswered}
                className={cn(
                  "btn-tactile group/option w-full p-4 sm:p-5 rounded-2xl text-left relative focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/35",
                  "transition-[background-color,border-color,box-shadow,color,opacity,transform] duration-200 ease-(--ease-out)",
                  isCorrect
                    ? "bg-emerald-500/10 ring-2 ring-emerald-500/45 text-emerald-800 dark:text-emerald-200"
                    : isWrongPick
                      ? "bg-rose-500/10 ring-2 ring-rose-500/45 text-rose-800 dark:text-rose-200"
                      : isMutedAfterAnswer
                        ? "bg-card/35 ring-1 ring-border/40 text-muted-foreground opacity-50 cursor-default"
                        : "bg-card/60 hover:bg-card ring-1 ring-foreground/6 hover:ring-foreground/20 cursor-pointer"
                )}
              >
                <div className="flex items-start gap-3.5">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-semibold tabular-nums transition-colors duration-200",
                      isCorrect
                        ? "bg-emerald-500 text-white"
                        : isWrongPick
                          ? "bg-rose-500 text-white"
                          : isMutedAfterAnswer
                            ? "bg-secondary/80 text-muted-foreground ring-1 ring-foreground/6"
                            : "bg-secondary/80 text-muted-foreground ring-1 ring-foreground/6 group-hover/option:bg-primary group-hover/option:text-primary-foreground"
                    )}
                  >
                    {isCorrect ? (
                      <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                    ) : isWrongPick ? (
                      <X className="h-3.5 w-3.5" strokeWidth={2.5} />
                    ) : (
                      letter
                    )}
                  </span>

                  <span className="text-base md:text-[1.03rem] leading-relaxed">
                    <FormattedText text={option.text} />
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

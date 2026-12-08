"use client"

import React, { useEffect, useRef, useState } from "react"
import { Play, RotateCcw } from "lucide-react"
import { useTranslation } from "@/components/translation-context"
import { FormattedText } from "@/components/formatted-text"
import type { ComparisonScenarioKey } from "@/lib/types"
import { cn } from "@/lib/utils"

const DIGITS = [0, 1, 2, 3, 4, 5, 6] as const
const GAUGE_RADIUS = 52
const GAUGE_CIRCUMFERENCE = 2 * Math.PI * GAUGE_RADIUS

function getInitial(name: string): string {
    return Array.from(name.trim())[0]?.toUpperCase() ?? "?"
}

function RollingDigit({ value, max = 6 }: { value: number; max?: number }) {
    const clamped = Math.max(0, Math.min(max, value))
    return (
        <span className="nf-slot" aria-hidden="true">
            <span
                className="nf-strip"
                style={{ transform: `translateY(${-clamped * 1.15}em)` }}
            >
                {DIGITS.slice(0, max + 1).map((d) => (
                    <span key={d}>{d}</span>
                ))}
            </span>
        </span>
    )
}

function MessageBubble({
    time,
    author,
    children,
    align,
    locked = false,
}: {
    time: string
    author: string
    children: React.ReactNode
    align: "left" | "right"
    locked?: boolean
}) {
    const isRight = align === "right"
    const initial = getInitial(author)

    return (
        <div
            className={cn(
                "transition-[opacity,transform,filter] duration-300 ease-(--ease-out)",
                isRight
                    ? "flex items-end justify-end gap-2.5"
                    : "flex items-end justify-start gap-2.5",
                locked && "opacity-15 translate-y-1 scale-[0.985] blur-[1.5px]"
            )}
        >
            {!isRight && (
                <span
                    aria-hidden="true"
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary text-[11px] font-semibold text-secondary-foreground ring-1 ring-foreground/8"
                >
                    {initial}
                </span>
            )}

            <div
                className={
                    isRight
                        ? "bg-secondary/65 px-3.5 py-2.5 rounded-2xl rounded-br-sm max-w-[85%] ring-1 ring-foreground/6"
                        : "bg-card px-3.5 py-2.5 rounded-2xl rounded-bl-sm max-w-[85%] ring-1 ring-foreground/8"
                }
            >
                <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground mb-1 tabular-nums">
                    <span className="font-medium text-foreground/75">{author}</span>
                    <span aria-hidden="true">·</span>
                    <span>{time}</span>
                </div>
                <p className="leading-relaxed text-foreground/95">{children}</p>
            </div>

            {isRight && (
                <span
                    aria-hidden="true"
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/12 text-[11px] font-semibold text-foreground ring-1 ring-foreground/10"
                >
                    {initial}
                </span>
            )}
        </div>
    )
}

export function ComparisonSection() {
    const { t } = useTranslation()
    const [scenario, setScenario] = useState<ComparisonScenarioKey>("hello")
    const [minute, setMinute] = useState<number>(6)
    const [isPlaying, setIsPlaying] = useState<boolean>(false)
    const playTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)

    const stopPlayback = () => {
        if (playTimerRef.current) {
            clearInterval(playTimerRef.current)
            playTimerRef.current = null
        }
        setIsPlaying(false)
    }

    useEffect(() => {
        return () => {
            if (playTimerRef.current) clearInterval(playTimerRef.current)
        }
    }, [])

    const handleSelectScenario = (next: ComparisonScenarioKey) => {
        stopPlayback()
        setScenario(next)
        setMinute(next === "context" ? 1 : next === "minute" ? 5 : 6)
    }

    const handlePlayTimeline = () => {
        stopPlayback()
        const targetMax = scenario === "context" ? 1 : 6
        setMinute(0)
        setIsPlaying(true)
        let current = 0
        playTimerRef.current = setInterval(() => {
            current += 1
            setMinute(current)
            if (current >= targetMax) {
                stopPlayback()
            }
        }, 480)
    }

    const scenarioMetrics = {
        hello: {
            duration: minute,
            messages: minute >= 6 ? 3 : minute >= 5 ? 2 : 1,
            wasted: Math.min(5, minute),
            efficiency: minute === 0 ? 50 : 12,
            statusLabel: t.benchFocusBroken,
            strokeClass: "stroke-rose-500 dark:stroke-rose-400",
            dotClass: "bg-rose-500",
            toneClass: "text-rose-600 dark:text-rose-400",
        },
        minute: {
            duration: Math.min(5, minute),
            messages: minute >= 5 ? 3 : minute >= 4 ? 2 : 1,
            wasted: Math.min(4, minute),
            efficiency: minute === 0 ? 58 : 28,
            statusLabel: t.benchFocusVague,
            strokeClass: "stroke-amber-500 dark:stroke-amber-400",
            dotClass: "bg-amber-500",
            toneClass: "text-amber-600 dark:text-amber-400",
        },
        context: {
            duration: Math.min(1, minute),
            messages: minute >= 1 ? 2 : 1,
            wasted: 0,
            efficiency: 100,
            statusLabel: t.benchFocusIntact,
            strokeClass: "stroke-emerald-500 dark:stroke-emerald-400",
            dotClass: "bg-emerald-500",
            toneClass: "text-emerald-600 dark:text-emerald-400",
        },
    }[scenario]

    const gaugeOffset = GAUGE_CIRCUMFERENCE * (1 - scenarioMetrics.efficiency / 100)

    const scenarios: { key: ComparisonScenarioKey; letter: string; label: string }[] = [
        { key: "hello", letter: "A", label: t.benchScenarioHello },
        { key: "minute", letter: "B", label: t.benchScenarioMinute },
        { key: "context", letter: "C", label: t.benchScenarioContext },
    ]

    return (
        <div className="max-w-5xl mx-auto">
            <div className="surface-elevated rounded-[min(var(--radius-4xl),24px)] overflow-hidden">
                {/* Top Telemetry Strip — Rolling NumberFlow Counters */}
                <div className="px-5 sm:px-6 py-4 border-b border-border/60 bg-secondary/25 flex flex-wrap items-center justify-between gap-4">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                        {t.benchScenarioLabel}
                    </span>

                    <div
                        className="flex items-center gap-4 sm:gap-5 text-xs"
                        aria-live="polite"
                    >
                        <div className="flex items-baseline gap-1 font-mono tabular-nums">
                            <span className="text-lg font-semibold text-foreground">
                                <RollingDigit value={scenarioMetrics.duration} max={6} />
                            </span>
                            <span className="sr-only">{scenarioMetrics.duration}</span>
                            <span className="text-muted-foreground">{t.benchMetricMin}</span>
                        </div>

                        <span className="h-3.5 w-px bg-border" aria-hidden="true" />

                        <div className="flex items-baseline gap-1 font-mono tabular-nums">
                            <span className="text-lg font-semibold text-foreground">
                                <RollingDigit value={scenarioMetrics.messages} max={3} />
                            </span>
                            <span className="sr-only">{scenarioMetrics.messages}</span>
                            <span className="text-muted-foreground">{t.benchMetricMsg}</span>
                        </div>

                        <span className="h-3.5 w-px bg-border" aria-hidden="true" />

                        <div className="flex items-baseline gap-1 font-mono tabular-nums">
                            <span className={cn("text-lg font-semibold transition-colors", scenarioMetrics.toneClass)}>
                                <RollingDigit value={scenarioMetrics.wasted} max={5} />
                            </span>
                            <span className="sr-only">{scenarioMetrics.wasted}</span>
                            <span className="text-muted-foreground">{t.benchMetricWasted}</span>
                        </div>
                    </div>
                </div>

                {/* Bench Body: Left = Keycap Triggers + Live Thread | Right = Focus Gauge */}
                <div className="p-5 sm:p-6 grid lg:grid-cols-12 gap-6 items-stretch">
                    {/* Left Column */}
                    <div className="lg:col-span-8 flex flex-col justify-between gap-5">
                        {/* 3 Physical Keycap Scenario Buttons */}
                        <div className="grid grid-cols-3 gap-2.5">
                            {scenarios.map((item) => {
                                const isActive = scenario === item.key
                                return (
                                    <button
                                        key={item.key}
                                        type="button"
                                        onClick={() => handleSelectScenario(item.key)}
                                        aria-pressed={isActive}
                                        className={cn(
                                            "keycap rounded-xl px-3 py-2.5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
                                            isActive && "keycap-active"
                                        )}
                                    >
                                        <span className="block font-mono text-[10px] opacity-60">
                                            {item.letter}
                                        </span>
                                        <span className="block text-xs sm:text-sm font-medium truncate mt-0.5">
                                            {item.label}
                                        </span>
                                    </button>
                                )
                            })}
                        </div>

                        {/* Live Conversation Thread */}
                        <div className="rounded-2xl bg-secondary/30 ring-1 ring-foreground/6 p-4 sm:p-5 min-h-[236px] flex flex-col justify-center text-sm space-y-3.5">
                            {scenario === "hello" && (
                                <>
                                    <MessageBubble time="10:00" author={t.chatYou} align="right" locked={minute < 0}>
                                        <FormattedText text={t.badMsg1} />
                                    </MessageBubble>

                                    <div
                                        className={cn(
                                            "text-center text-xs text-muted-foreground py-1 flex items-center gap-3 transition-opacity duration-300",
                                            minute < 1 && "opacity-15"
                                        )}
                                    >
                                        <div className="flex-1 h-px bg-border/80" />
                                        <span className="inline-flex items-center gap-2 italic">
                                            <span className="typing-dots text-muted-foreground/80" aria-hidden="true">
                                                <span />
                                                <span />
                                                <span />
                                            </span>
                                            <span>{t.badWait}</span>
                                        </span>
                                        <div className="flex-1 h-px bg-border/80" />
                                    </div>

                                    <MessageBubble time="10:05" author={t.chatColleague} align="left" locked={minute < 5}>
                                        <FormattedText text={t.badReply} />
                                    </MessageBubble>

                                    <MessageBubble time="10:06" author={t.chatYou} align="right" locked={minute < 6}>
                                        <FormattedText text={t.badMsg2} />
                                    </MessageBubble>
                                </>
                            )}

                            {scenario === "minute" && (
                                <>
                                    <MessageBubble time="10:00" author={t.chatYou} align="right" locked={minute < 0}>
                                        <FormattedText text={t.benchMinuteMsg1} />
                                    </MessageBubble>

                                    <div
                                        className={cn(
                                            "text-center text-xs text-muted-foreground py-1 flex items-center gap-3 transition-opacity duration-300",
                                            minute < 1 && "opacity-15"
                                        )}
                                    >
                                        <div className="flex-1 h-px bg-border/80" />
                                        <span className="inline-flex items-center gap-2 italic">
                                            <span className="typing-dots text-muted-foreground/80" aria-hidden="true">
                                                <span />
                                                <span />
                                                <span />
                                            </span>
                                            <span>{t.benchMinuteWait}</span>
                                        </span>
                                        <div className="flex-1 h-px bg-border/80" />
                                    </div>

                                    <MessageBubble time="10:04" author={t.chatColleague} align="left" locked={minute < 4}>
                                        <FormattedText text={t.benchMinuteReply} />
                                    </MessageBubble>

                                    <MessageBubble time="10:05" author={t.chatYou} align="right" locked={minute < 5}>
                                        <FormattedText text={t.benchMinuteMsg2} />
                                    </MessageBubble>
                                </>
                            )}

                            {scenario === "context" && (
                                <>
                                    <MessageBubble time="10:00" author={t.chatYou} align="right" locked={minute < 0}>
                                        <FormattedText text={t.goodMsg1} />
                                    </MessageBubble>

                                    <div
                                        className={cn(
                                            "text-center text-xs text-emerald-700 dark:text-emerald-300 italic py-1 flex items-center gap-3 transition-opacity duration-300",
                                            minute < 1 && "opacity-15"
                                        )}
                                    >
                                        <div className="flex-1 h-px bg-emerald-500/25" />
                                        <span>{t.goodContext}</span>
                                        <div className="flex-1 h-px bg-emerald-500/25" />
                                    </div>

                                    <MessageBubble time="10:01" author={t.chatColleague} align="left" locked={minute < 1}>
                                        <FormattedText text={t.goodReply} />
                                    </MessageBubble>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Right Column: Radial Focus Gauge */}
                    <div className="lg:col-span-4 rounded-2xl bg-secondary/30 ring-1 ring-foreground/6 p-5 flex flex-col items-center justify-between gap-4">
                        <div className="w-full flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                            <span>{t.benchFocusTitle}</span>
                            <span className={cn("inline-flex items-center gap-1.5 font-semibold", scenarioMetrics.toneClass)}>
                                <span className={cn("h-1.5 w-1.5 rounded-full", scenarioMetrics.dotClass)} aria-hidden="true" />
                                {scenarioMetrics.statusLabel}
                            </span>
                        </div>

                        <div className="relative h-36 w-36 flex items-center justify-center my-1">
                            <svg
                                width="144"
                                height="144"
                                viewBox="0 0 132 132"
                                className="-rotate-90"
                                aria-hidden="true"
                            >
                                <circle
                                    cx="66"
                                    cy="66"
                                    r={GAUGE_RADIUS}
                                    fill="none"
                                    className="stroke-foreground/10"
                                    strokeWidth="9"
                                    strokeLinecap="round"
                                />
                                <circle
                                    cx="66"
                                    cy="66"
                                    r={GAUGE_RADIUS}
                                    fill="none"
                                    className={cn("gauge-arc", scenarioMetrics.strokeClass)}
                                    strokeWidth="9"
                                    strokeLinecap="round"
                                    strokeDasharray={GAUGE_CIRCUMFERENCE}
                                    strokeDashoffset={gaugeOffset}
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="font-mono text-3xl font-semibold tabular-nums tracking-tight text-foreground">
                                    {scenarioMetrics.efficiency}%
                                </span>
                                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mt-0.5">
                                    {t.benchFocusEfficiency}
                                </span>
                            </div>
                        </div>

                        <div className="w-full grid grid-cols-2 gap-2 pt-3 border-t border-border/60 text-center">
                            <div>
                                <div className="font-mono text-sm font-semibold tabular-nums text-foreground">
                                    {scenarioMetrics.duration} {t.benchMetricMin}
                                </div>
                                <div className="text-[11px] text-muted-foreground">
                                    10:00 → 10:0{scenarioMetrics.duration}
                                </div>
                            </div>
                            <div>
                                <div className="font-mono text-sm font-semibold tabular-nums text-foreground">
                                    {scenarioMetrics.messages} {t.benchMetricMsg}
                                </div>
                                <div className={cn("text-[11px]", scenarioMetrics.toneClass)}>
                                    {scenarioMetrics.wasted} {t.benchMetricWasted}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Scrubbable Timeline Bar */}
                <div className="px-5 sm:px-6 py-3.5 border-t border-border/60 bg-secondary/25 flex items-center gap-3.5">
                    <button
                        type="button"
                        onClick={handlePlayTimeline}
                        aria-label={t.benchPlayTimeline}
                        className="keycap h-8 w-8 rounded-full inline-flex items-center justify-center shrink-0 cursor-pointer text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
                    >
                        {isPlaying ? (
                            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                            <Play className="h-3.5 w-3.5 ml-0.5" aria-hidden="true" />
                        )}
                    </button>
                    <span className="font-mono text-xs text-muted-foreground tabular-nums shrink-0">
                        10:00
                    </span>
                    <input
                        type="range"
                        min={0}
                        max={6}
                        step={1}
                        value={minute}
                        aria-label={t.benchTimelineLabel}
                        onChange={(e) => {
                            stopPlayback()
                            setMinute(Number(e.target.value))
                        }}
                        className="timeline-scrub flex-1"
                    />
                    <span className="font-mono text-xs font-medium text-foreground tabular-nums w-11 text-right shrink-0">
                        10:0{minute}
                    </span>
                </div>
            </div>
        </div>
    )
}

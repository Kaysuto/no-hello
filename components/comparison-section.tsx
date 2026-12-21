"use client"

import { useEffect, useRef, useState } from "react"
import { Play, RotateCcw } from "lucide-react"
import { useTranslation } from "@/components/translation-context"
import { FormattedText } from "@/components/formatted-text"
import { Button } from "@/components/ui/button"
import type { ComparisonScenarioKey, ComparisonThread } from "@/lib/types"
import { cn } from "@/lib/utils"

const LAST_MINUTE = 6
const MINUTES = Array.from({ length: LAST_MINUTE + 1 }, (_, minute) => minute)
const STEP_MS = 600

// Grid row 1 holds the thread header, so minute 0 sits on row 2
const rowOf = (minute: number) => minute + 2
const clock = (minute: number) => `10:0${minute}`

function Thread({
    thread,
    minute,
    className,
}: {
    thread: ComparisonThread
    minute: number
    className?: string
}) {
    const { t } = useTranslation()
    const { messages, lost, note, focus, status } = thread
    const lastMessageAt = messages[messages.length - 1].at
    const waitedRatio = lost > 1 ? Math.min(1, Math.max(0, minute / (lost - 1))) : 0

    return (
        <section
            aria-label={thread.label}
            className={cn("col-start-2 row-span-full row-start-1 grid grid-rows-subgrid", className)}
        >
            <header className="pb-3">
                <h3 className="font-display text-2xl leading-tight font-bold tracking-tight">{thread.label}</h3>
                <p className="mt-1 text-muted-foreground tabular-nums">
                    {Math.min(lastMessageAt, minute)} {t.benchMetricMin}, {messages.filter((m) => m.at <= minute).length}{" "}
                    {t.benchMetricMsg}
                </p>
            </header>

            {messages.map(({ at, fromYou, text }) => (
                <div
                    key={at}
                    style={{ gridRow: rowOf(at) }}
                    className={cn(
                        "relative max-w-[94%] self-start rounded-2xl px-3.5 pt-1.5 pb-2 text-[0.9375rem] leading-snug transition-[opacity,transform] duration-200 ease-(--ease-out)",
                        "my-1",
                        fromYou
                            ? "origin-bottom-right justify-self-end rounded-br-sm bg-primary text-primary-foreground"
                            : "origin-bottom-left justify-self-start rounded-bl-sm bg-card text-card-foreground",
                        at > minute && "scale-95 opacity-0"
                    )}
                >
                    <p className="text-xs opacity-75">
                        {fromYou ? t.chatYou : t.chatColleague}
                        <span className="sr-only">, {clock(at)}</span>
                    </p>
                    <p>
                        <FormattedText text={text} />
                    </p>
                </div>
            ))}

            {lost > 0 ? (
                <div
                    style={{ gridRow: `${rowOf(1)} / ${rowOf(lost)}` }}
                    className="relative flex flex-col justify-center px-4 text-signal"
                >
                    <div
                        aria-hidden="true"
                        style={{ clipPath: `inset(0 0 ${(1 - waitedRatio) * 100}% 0)` }}
                        className={cn("hatch absolute inset-0", minute > 0 && "transition-[clip-path] duration-600 ease-linear motion-reduce:transition-none")}
                    />
                    <div
                        className={cn(
                            "relative max-w-[18rem] self-center rounded-md bg-background px-4 py-3",
                            minute === 0 && "opacity-0"
                        )}
                    >
                        <p className="font-display text-lg font-bold tracking-tight">
                            <span className="mr-1.5 text-6xl leading-none tabular-nums">{Math.min(lost, minute)}</span>
                            {t.benchMetricWasted}
                        </p>
                        <p className="mt-2 text-sm leading-snug text-foreground">
                            {note}{" "}
                            <span className="typing-dots text-signal" aria-hidden="true">
                                <span />
                                <span />
                                <span />
                            </span>
                        </p>
                    </div>
                </div>
            ) : (
                <p
                    style={{ gridRow: `${rowOf(lastMessageAt + 1)} / span 2` }}
                    className={cn(
                        "relative mt-3 max-w-[18rem] leading-snug text-muted-foreground transition-opacity duration-200",
                        minute < lastMessageAt && "opacity-0"
                    )}
                >
                    {note}
                </p>
            )}

            <footer style={{ gridRow: rowOf(LAST_MINUTE + 1) }} className="pt-4">
                <p className="flex items-baseline justify-between gap-3">
                    <span>{t.benchFocusTitle}</span>
                    <span className={cn("font-bold tabular-nums", lost > 0 && "text-signal")}>
                        {status}, {focus} %
                    </span>
                </p>
                <div aria-hidden="true" className="hatch mt-2 h-3 overflow-hidden rounded-sm">
                    <div className="h-full bg-foreground" style={{ width: `${focus}%` }} />
                </div>
            </footer>
        </section>
    )
}

const COLUMN_CLASS = ["lg:col-start-2", "lg:col-start-3", "lg:col-start-4"] as const

export function ComparisonSection() {
    const { t } = useTranslation()
    const [scenario, setScenario] = useState<ComparisonScenarioKey>("hello")
    const [minute, setMinute] = useState(LAST_MINUTE)
    const [isPlaying, setIsPlaying] = useState(false)
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

    const stopPlayback = () => {
        if (timerRef.current) clearInterval(timerRef.current)
        timerRef.current = null
        setIsPlaying(false)
    }

    useEffect(() => {
        return () => {
            if (timerRef.current) clearInterval(timerRef.current)
        }
    }, [])

    const play = () => {
        stopPlayback()
        setMinute(0)
        setIsPlaying(true)
        let current = 0
        timerRef.current = setInterval(() => {
            current += 1
            setMinute(current)
            if (current >= LAST_MINUTE) stopPlayback()
        }, STEP_MS)
    }

    const threads: ComparisonThread[] = [
        {
            key: "hello",
            label: t.benchScenarioHello,
            messages: [
                { at: 0, fromYou: true, text: t.badMsg1 },
                { at: 5, fromYou: false, text: t.badReply },
                { at: 6, fromYou: true, text: t.badMsg2 },
            ],
            lost: 5,
            note: t.badWait,
            focus: 12,
            status: t.benchFocusBroken,
        },
        {
            key: "minute",
            label: t.benchScenarioMinute,
            messages: [
                { at: 0, fromYou: true, text: t.benchMinuteMsg1 },
                { at: 4, fromYou: false, text: t.benchMinuteReply },
                { at: 5, fromYou: true, text: t.benchMinuteMsg2 },
            ],
            lost: 4,
            note: t.benchMinuteWait,
            focus: 28,
            status: t.benchFocusVague,
        },
        {
            key: "context",
            label: t.benchScenarioContext,
            messages: [
                { at: 0, fromYou: true, text: t.goodMsg1 },
                { at: 1, fromYou: false, text: t.goodReply },
            ],
            lost: 0,
            note: t.goodContext,
            focus: 100,
            status: t.benchFocusIntact,
        },
    ]

    return (
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="font-display text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl">
                {t.compSectionTitle}
            </h2>
            <p className="mt-3 text-lg sm:text-xl">{t.compSectionDesc}</p>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
                <Button
                    variant="outline"
                    size="lg"
                    onClick={play}
                    className="pressable h-11 cursor-pointer border-foreground px-4 text-base"
                >
                    {isPlaying ? <RotateCcw aria-hidden="true" /> : <Play aria-hidden="true" />}
                    {t.benchPlayTimeline}
                </Button>
                <div className="flex min-w-64 flex-1 items-center gap-4">
                    <input
                        type="range"
                        min={0}
                        max={LAST_MINUTE}
                        step={1}
                        value={minute}
                        aria-label={t.benchTimelineLabel}
                        aria-valuetext={clock(minute)}
                        onChange={(e) => {
                            stopPlayback()
                            setMinute(Number(e.target.value))
                        }}
                        className="timeline-scrub min-w-0 flex-1 rounded-sm focus-visible:outline-2 focus-visible:outline-ring"
                    />
                    <span aria-hidden="true" className="w-[3em] text-right font-display text-2xl font-bold">
                        {clock(minute)}
                    </span>
                </div>
            </div>

            {/* Below lg only one thread fits, so the visitor picks it */}
            <div role="group" aria-label={t.benchScenarioLabel} className="mt-4 flex flex-wrap gap-2 lg:hidden">
                {threads.map(({ key, label }) => (
                    <Button
                        key={key}
                        variant={scenario === key ? "default" : "secondary"}
                        aria-pressed={scenario === key}
                        onClick={() => setScenario(key)}
                        className="pressable h-11 cursor-pointer px-4 text-base"
                    >
                        {label}
                    </Button>
                ))}
            </div>

            {/* One row per minute, shared by every thread: the empty height is the time lost */}
            <div className="mt-7 grid grid-cols-[3.25rem_minmax(0,1fr)] grid-rows-[auto_repeat(7,minmax(4.5rem,auto))_auto] lg:grid-cols-[4rem_repeat(3,minmax(0,1fr))] lg:gap-x-8">
                {MINUTES.map((m) => (
                    <div
                        key={m}
                        aria-hidden="true"
                        style={{ gridRow: rowOf(m) }}
                        className={cn(
                            "col-span-full col-start-1 border-t border-border pt-1.5 text-sm tabular-nums transition-colors duration-200",
                            m > minute && "text-muted-foreground/60",
                            m === minute && "font-bold"
                        )}
                    >
                        {clock(m)}
                    </div>
                ))}
                {threads.map((thread, i) => (
                    <Thread
                        key={thread.key}
                        thread={thread}
                        minute={minute}
                        className={cn(COLUMN_CLASS[i], thread.key !== scenario && "max-lg:hidden")}
                    />
                ))}
            </div>
        </div>
    )
}

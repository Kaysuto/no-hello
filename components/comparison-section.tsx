"use client"

import React from "react"
import { XCircle, CheckCircle2, Clock } from "lucide-react"
import { useTranslation } from "@/components/translation-context"
import { FormattedText } from "@/components/formatted-text"
import { motion } from "framer-motion"
import {
    staggerContainer,
    staggerItem,
    cardFadeInUp,
    cardFadeInUpDelayed,
} from "@/lib/animations"

function getInitial(name: string): string {
    return Array.from(name.trim())[0]?.toUpperCase() ?? "?"
}

function MessageBubble({
    time,
    author,
    children,
    align,
}: {
    time: string
    author: string
    children: React.ReactNode
    align: "left" | "right"
}) {
    const isRight = align === "right"
    const initial = getInitial(author)

    return (
        <motion.div
            variants={staggerItem}
            className={
                isRight
                    ? "flex items-end justify-end gap-2.5"
                    : "flex items-end justify-start gap-2.5"
            }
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
                        ? "bg-secondary/65 px-3.5 py-2.5 rounded-2xl rounded-br-sm max-w-[85%] ring-1 ring-foreground/5"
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
        </motion.div>
    )
}

export function ComparisonSection() {
    const { t } = useTranslation()

    return (
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-7xl mx-auto">
            {/* Bad Practice */}
            <motion.div
                variants={cardFadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
            >
                <div className="rounded-[min(var(--radius-4xl),24px)] ring-1 ring-foreground/6 bg-card overflow-hidden h-full flex flex-col">
                    <div className="flex items-center justify-between gap-2 px-5 py-3.5 border-b border-border/60 bg-rose-500/[0.06] dark:bg-rose-500/[0.08]">
                        <div className="flex items-center gap-2.5 min-w-0">
                            <span className="flex items-center justify-center h-6 w-6 shrink-0 rounded-full bg-rose-500/12">
                                <XCircle className="h-3.5 w-3.5 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                            </span>
                            <span className="text-sm font-semibold text-rose-700 dark:text-rose-300 truncate">
                                {t.badTitle}
                            </span>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/10 px-2.5 py-0.5 text-[11px] font-medium text-rose-700 dark:text-rose-300 ring-1 ring-rose-500/15 tabular-nums shrink-0">
                            <Clock className="h-3 w-3 opacity-80" aria-hidden="true" />
                            {t.badDuration}
                        </span>
                    </div>
                    <div className="p-5 flex-1">
                        <motion.div
                            className="space-y-4 text-sm"
                            variants={staggerContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        >
                            <MessageBubble time="10:00" author={t.chatYou} align="right">
                                <FormattedText text={t.badMsg1} />
                            </MessageBubble>

                            <motion.div
                                variants={staggerItem}
                                className="text-center text-xs text-muted-foreground py-1.5 flex items-center gap-3"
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
                            </motion.div>

                            <MessageBubble time="10:05" author={t.chatColleague} align="left">
                                <FormattedText text={t.badReply} />
                            </MessageBubble>
                            <MessageBubble time="10:06" author={t.chatYou} align="right">
                                <FormattedText text={t.badMsg2} />
                            </MessageBubble>
                        </motion.div>
                    </div>
                </div>
            </motion.div>

            {/* Good Practice */}
            <motion.div
                variants={cardFadeInUpDelayed}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
            >
                <div className="rounded-[min(var(--radius-4xl),24px)] ring-1 ring-foreground/6 bg-card overflow-hidden h-full flex flex-col">
                    <div className="flex items-center justify-between gap-2 px-5 py-3.5 border-b border-border/60 bg-emerald-500/[0.06] dark:bg-emerald-500/[0.08]">
                        <div className="flex items-center gap-2.5 min-w-0">
                            <span className="flex items-center justify-center h-6 w-6 shrink-0 rounded-full bg-emerald-500/12">
                                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                            </span>
                            <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-300 truncate">
                                {t.goodTitle}
                            </span>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300 ring-1 ring-emerald-500/15 tabular-nums shrink-0">
                            <Clock className="h-3 w-3 opacity-80" aria-hidden="true" />
                            {t.goodDuration}
                        </span>
                    </div>
                    <div className="p-5 flex-1">
                        <motion.div
                            className="space-y-4 text-sm h-full"
                            variants={staggerContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        >
                            <MessageBubble time="10:00" author={t.chatYou} align="right">
                                <FormattedText text={t.goodMsg1} />
                            </MessageBubble>

                            <motion.div
                                variants={staggerItem}
                                className="text-center text-xs text-muted-foreground italic py-1.5 flex items-center gap-3"
                            >
                                <div className="flex-1 h-px bg-border/80" />
                                <span>{t.goodContext}</span>
                                <div className="flex-1 h-px bg-border/80" />
                            </motion.div>

                            <MessageBubble time="10:01" author={t.chatColleague} align="left">
                                <FormattedText text={t.goodReply} />
                            </MessageBubble>
                        </motion.div>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}

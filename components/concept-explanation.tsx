"use client"

import { useTranslation } from "@/components/translation-context"
import { motion } from "framer-motion"
import { PhoneOff, Clock, MessageSquarePlus, CheckCircle2, type LucideIcon } from "lucide-react"
import { conceptCard, conceptList, conceptStep } from "@/lib/animations"

type Step = {
    title: string
    body: string
    Icon: LucideIcon
    accent: string
    accentBg: string
    accentRing: string
}

export function ConceptExplanation() {
    const { t } = useTranslation()

    const steps: Step[] = [
        {
            title: t.conceptProblemTitle,
            body: t.conceptProblemBody,
            Icon: PhoneOff,
            accent: "text-rose-600 dark:text-rose-400",
            accentBg: "bg-rose-500/10",
            accentRing: "ring-rose-500/20",
        },
        {
            title: t.conceptConsequenceTitle,
            body: t.conceptConsequenceBody,
            Icon: Clock,
            accent: "text-amber-600 dark:text-amber-400",
            accentBg: "bg-amber-500/10",
            accentRing: "ring-amber-500/20",
        },
        {
            title: t.conceptSolutionTitle,
            body: t.conceptSolutionBody,
            Icon: MessageSquarePlus,
            accent: "text-sky-600 dark:text-sky-400",
            accentBg: "bg-sky-500/10",
            accentRing: "ring-sky-500/20",
        },
        {
            title: t.conceptBenefitTitle,
            body: t.conceptBenefitBody,
            Icon: CheckCircle2,
            accent: "text-emerald-600 dark:text-emerald-400",
            accentBg: "bg-emerald-500/10",
            accentRing: "ring-emerald-500/20",
        },
    ]

    return (
        <div className="max-w-5xl mx-auto px-6 lg:px-8 space-y-10">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={conceptCard}
                className="text-center max-w-2xl mx-auto space-y-2"
            >
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                    {t.conceptTitle}
                </h2>
            </motion.div>

            {/* Compact 2x2 Grid for the 4 principles */}
            <motion.ol
                className="grid sm:grid-cols-2 gap-4"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={conceptList}
            >
                {steps.map((step, idx) => {
                    const { Icon } = step
                    return (
                        <motion.li
                            key={idx}
                            variants={conceptStep}
                            className="surface-elevated rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-3"
                        >
                            <div className="flex items-center justify-between gap-3">
                                <span
                                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${step.accentBg} ring-1 ${step.accentRing}`}
                                >
                                    <Icon className={`h-4.5 w-4.5 ${step.accent}`} aria-hidden="true" />
                                </span>
                                <span
                                    className="font-mono text-xs font-medium tabular-nums text-muted-foreground/60"
                                    aria-hidden="true"
                                >
                                    {String(idx + 1).padStart(2, "0")}
                                </span>
                            </div>

                            <div className="space-y-1.5">
                                <h3 className={`text-lg font-semibold tracking-tight ${step.accent}`}>
                                    {step.title}
                                </h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    {step.body}
                                </p>
                            </div>
                        </motion.li>
                    )
                })}
            </motion.ol>
        </div>
    )
}

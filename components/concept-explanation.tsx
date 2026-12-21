"use client"

import { useTranslation } from "@/components/translation-context"

export function ConceptExplanation() {
    const { t } = useTranslation()

    const rest = [
        { title: t.conceptConsequenceTitle, body: t.conceptConsequenceBody },
        { title: t.conceptSolutionTitle, body: t.conceptSolutionBody },
        { title: t.conceptBenefitTitle, body: t.conceptBenefitBody },
    ]

    return (
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="text-lg font-bold sm:text-xl">{t.conceptTitle}</h2>

            {/* The phone analogy carries the argument, so it gets the display size */}
            <p className="mt-4 max-w-[22ch] font-display text-[clamp(1.75rem,4.4vw,3.25rem)] leading-[1.08] font-bold tracking-[-0.025em] text-pretty sm:max-w-[26ch]">
                <span className="sr-only">{t.conceptProblemTitle} : </span>
                {t.conceptProblemBody}
            </p>

            <dl className="mt-9 space-y-6 lg:mt-12 lg:ml-auto lg:max-w-3xl">
                {rest.map(({ title, body }) => (
                    <div key={title} className="grid gap-x-10 gap-y-1 sm:grid-cols-[12rem_1fr]">
                        <dt className="font-display text-xl leading-snug font-bold">{title}</dt>
                        <dd className="max-w-[46ch] text-lg leading-normal text-pretty">{body}</dd>
                    </div>
                ))}
            </dl>
        </div>
    )
}

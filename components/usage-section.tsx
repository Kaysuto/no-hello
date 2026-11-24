"use client"

import { useTranslation } from "@/components/translation-context"
import { CopyButton } from "@/components/copy-button"
import { motion } from "framer-motion"
import { fadeInUp } from "@/lib/animations"
import { EXTERNAL_LINKS } from "@/lib/constants"

export function UsageSection() {
    const { t } = useTranslation()

    return (
        <motion.div
            className="max-w-4xl mx-auto px-6 lg:px-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
        >
            <div className="relative overflow-hidden rounded-[min(var(--radius-4xl),24px)] ring-1 ring-foreground/6 bg-card p-6 sm:p-8 md:p-10">
                {/* Subtle accent gradient overlay */}
                <div className="absolute inset-0 pointer-events-none rounded-[min(var(--radius-4xl),24px)] bg-linear-to-br from-foreground/[0.03] via-transparent to-transparent" />

                <div className="relative space-y-6">
                    {/* Header + Bio URL quick-copy pill */}
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div className="space-y-2 max-w-xl">
                            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                                {t.usageTitle}
                            </h2>
                            <p className="text-muted-foreground leading-relaxed">
                                {t.usageDesc}
                            </p>
                        </div>

                        <div className="flex flex-col items-start md:items-end gap-1.5 shrink-0">
                            <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                                {t.usageBioLabel}
                            </span>
                            <CopyButton
                                text={EXTERNAL_LINKS.SITE_URL}
                                label={EXTERNAL_LINKS.SITE_DISPLAY}
                                toastTitle={t.usageLinkCopied}
                                toastDescription={t.usageLinkCopiedDesc}
                                variant="outline"
                                size="sm"
                                icon="link"
                                className="font-mono text-xs h-8 px-3"
                            />
                        </div>
                    </div>

                    {/* Ready-to-send message preview + primary copy CTA */}
                    <div className="rounded-2xl bg-secondary/45 ring-1 ring-foreground/5 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="space-y-1.5 min-w-0">
                            <span className="block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                                {t.usagePreviewLabel}
                            </span>
                            <p className="text-sm sm:text-[0.95rem] text-foreground/90 leading-relaxed break-words">
                                &ldquo;{t.shareCustomMsg}&rdquo;
                            </p>
                        </div>

                        <CopyButton
                            text={t.shareCustomMsg}
                            label={t.usageCopyCta}
                            toastTitle={t.shareMsgCopied}
                            toastDescription={t.shareMsgDesc}
                            variant="sheen"
                            size="lg"
                            className="shrink-0 w-full sm:w-auto"
                        />
                    </div>
                </div>
            </div>
        </motion.div>
    )
}

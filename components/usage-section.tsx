"use client"

import { useTranslation } from "@/components/translation-context"
import { CopyButton } from "@/components/copy-button"
import { EXTERNAL_LINKS } from "@/lib/constants"

export function UsageSection() {
    const { t } = useTranslation()

    return (
        <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-10 px-5 sm:px-8 lg:grid-cols-[5fr_6fr]">
            <div>
                <h2 className="font-display text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl">
                    {t.usageTitle}
                </h2>
                <p className="mt-4 max-w-[38ch] text-lg leading-normal text-pretty sm:text-xl">{t.usageDesc}</p>

                <p className="mt-7 font-bold">{t.usageBioLabel}</p>
                <CopyButton
                    text={EXTERNAL_LINKS.SITE_URL}
                    label={EXTERNAL_LINKS.SITE_DISPLAY}
                    toastTitle={t.usageLinkCopied}
                    toastDescription={t.usageLinkCopiedDesc}
                    icon="link"
                    className="mt-3 h-12 px-5 text-base"
                />
                <p className="mt-4 max-w-[42ch] text-pretty text-muted-foreground">{t.footerWarning}</p>
            </div>

            <div className="flex flex-col items-end">
                <p className="self-stretch pb-3 font-bold">{t.usagePreviewLabel}</p>
                <p className="rounded-3xl rounded-br-md bg-card px-6 py-5 text-lg leading-normal text-pretty break-words text-card-foreground sm:px-7 sm:py-6">
                    {t.shareCustomMsg}
                </p>
                <CopyButton
                    text={t.shareCustomMsg}
                    label={t.usageCopyCta}
                    toastTitle={t.shareMsgCopied}
                    toastDescription={t.shareMsgDesc}
                    variant="default"
                    className="mt-3 h-12 w-full px-6 text-base sm:w-auto"
                />
            </div>
        </div>
    )
}

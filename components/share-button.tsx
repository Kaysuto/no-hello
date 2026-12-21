"use client"

import { CopyButton } from "@/components/copy-button"
import { useTranslation } from "@/components/translation-context"

export function ShareButton() {
    const { t } = useTranslation()

    return (
        <CopyButton
            text={t.shareCustomMsg}
            label={t.shareBtn}
            toastTitle={t.shareMsgCopied}
            toastDescription={t.shareMsgDesc}
            variant="ghost"
            icon="share"
            className="h-12 w-full justify-start gap-3 px-3 text-base"
        />
    )
}

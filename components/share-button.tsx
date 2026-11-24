"use client"

import { CopyButton } from "@/components/copy-button"
import { useTranslation } from "@/components/translation-context"

export function ShareButton({ showLabel = true }: { showLabel?: boolean }) {
    const { t } = useTranslation()

    if (!showLabel) {
        return (
            <CopyButton
                text={t.shareCustomMsg}
                label={t.shareBtn}
                toastTitle={t.shareMsgCopied}
                toastDescription={t.shareMsgDesc}
                variant="ghost"
                icon="share"
                iconOnly
                className="h-9 w-9 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50"
            />
        )
    }

    return (
        <CopyButton
            text={t.shareCustomMsg}
            label={t.shareBtn}
            toastTitle={t.shareMsgCopied}
            toastDescription={t.shareMsgDesc}
            variant="ghost"
            size="default"
            icon="share"
            className="h-12 px-4 gap-3 rounded-2xl text-base text-muted-foreground hover:text-foreground hover:bg-muted/50 justify-start w-full"
        />
    )
}

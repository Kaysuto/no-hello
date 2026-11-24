"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Copy, Link2, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTranslation } from "@/components/translation-context"
import { copyToClipboard } from "@/lib/clipboard"
import { cn } from "@/lib/utils"

type CopyIconKind = "copy" | "link" | "share"

interface CopyButtonProps {
    text: string
    label: string
    copiedLabel?: string
    toastTitle: string
    toastDescription?: string
    variant?: "sheen" | "outline" | "ghost" | "secondary"
    size?: "default" | "sm" | "lg" | "icon"
    icon?: CopyIconKind
    iconOnly?: boolean
    className?: string
}

const ICONS = {
    copy: Copy,
    link: Link2,
    share: Share2,
} as const

export function CopyButton({
    text,
    label,
    copiedLabel,
    toastTitle,
    toastDescription,
    variant = "outline",
    size = "lg",
    icon = "copy",
    iconOnly = false,
    className,
}: CopyButtonProps) {
    const { t } = useTranslation()
    const [copied, setCopied] = useState(false)
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

    useEffect(() => {
        return () => {
            if (timerRef.current) clearTimeout(timerRef.current)
        }
    }, [])

    const handleCopy = async () => {
        const ok = await copyToClipboard(
            text,
            toastTitle,
            toastDescription,
            t.copyErrorTitle,
            t.copyErrorDesc
        )
        if (!ok) return

        setCopied(true)
        if (timerRef.current) clearTimeout(timerRef.current)
        timerRef.current = setTimeout(() => setCopied(false), 1800)
    }

    const IdleIcon = ICONS[icon]
    const activeCopiedLabel = copiedLabel ?? t.copied
    const buttonVariant = variant === "sheen" ? "default" : variant
    const motionStyleClass = variant === "sheen" ? "btn-sheen" : "btn-tactile"

    return (
        <Button
            type="button"
            variant={buttonVariant}
            size={iconOnly ? "icon" : size}
            onClick={() => void handleCopy()}
            aria-label={iconOnly ? (copied ? activeCopiedLabel : label) : undefined}
            className={cn(
                "cursor-pointer gap-2",
                motionStyleClass,
                copied &&
                    variant !== "sheen" &&
                    "border-emerald-500/40 text-emerald-700 dark:text-emerald-300",
                className
            )}
        >
            <span className="relative inline-flex h-4 w-4 shrink-0 items-center justify-center">
                <IdleIcon
                    aria-hidden="true"
                    className={cn(
                        "h-4 w-4 transition-[opacity,transform] duration-200 ease-(--ease-out)",
                        copied ? "scale-75 opacity-0" : "scale-100 opacity-100"
                    )}
                />
                <Check
                    aria-hidden="true"
                    className={cn(
                        "absolute inset-0 h-4 w-4 transition-[opacity,transform] duration-200 ease-(--ease-out)",
                        variant === "sheen"
                            ? "text-primary-foreground"
                            : "text-emerald-600 dark:text-emerald-400",
                        copied ? "scale-100 opacity-100" : "scale-75 opacity-0"
                    )}
                />
            </span>

            {iconOnly ? (
                <span className="sr-only" aria-live="polite">
                    {copied ? activeCopiedLabel : label}
                </span>
            ) : (
                <span className="relative" aria-live="polite">
                    {copied ? activeCopiedLabel : label}
                </span>
            )}
        </Button>
    )
}

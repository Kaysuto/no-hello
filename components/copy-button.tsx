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
    toastTitle: string
    toastDescription?: string
    variant?: "default" | "outline" | "ghost"
    icon?: CopyIconKind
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
    toastTitle,
    toastDescription,
    variant = "outline",
    icon = "copy",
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

    return (
        <Button
            type="button"
            variant={variant}
            size="lg"
            onClick={() => void handleCopy()}
            className={cn(
                "pressable cursor-pointer gap-2",
                variant === "outline" && "border-foreground",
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
                        copied ? "scale-100 opacity-100" : "scale-75 opacity-0"
                    )}
                />
            </span>

            <span aria-live="polite">{copied ? t.copied : label}</span>
        </Button>
    )
}

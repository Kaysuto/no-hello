"use client"

import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { ExternalLink as LinkIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { useTranslation } from "@/components/translation-context"

interface ExternalLinkProps {
    href: string
    label: string
    children: React.ReactNode
    className?: string
}

export function ExternalLink({ href, label, children, className }: ExternalLinkProps) {
    const { t } = useTranslation()

    return (
        <Dialog>
            <DialogTrigger asChild>
                <button
                    type="button"
                    className={cn(
                        "inline-flex cursor-pointer items-center gap-1 rounded-sm underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                        className
                    )}
                >
                    {children}
                </button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>{t.externalLinkTitle}</DialogTitle>
                    <DialogDescription>
                        {t.externalLinkDesc}{" "}
                        <span className="font-semibold text-foreground">{label}</span>
                    </DialogDescription>
                </DialogHeader>

                <div className="rounded-lg bg-secondary px-3.5 py-2.5 break-all">
                    {href}
                </div>

                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline" className="pressable h-11 cursor-pointer px-5 text-base">
                            {t.externalLinkCancel}
                        </Button>
                    </DialogClose>
                    <Button asChild className="pressable h-11 px-5 text-base">
                        <a href={href} target="_blank" rel="noopener noreferrer" className="gap-2">
                            {t.externalLinkConfirm}
                            <LinkIcon className="h-4 w-4" aria-hidden="true" />
                        </a>
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

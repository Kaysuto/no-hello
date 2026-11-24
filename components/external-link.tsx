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
                        "cursor-pointer hover:underline hover:text-foreground transition-colors inline-flex items-center gap-1 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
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

                <div className="rounded-xl bg-secondary/50 px-3.5 py-2.5 font-mono text-xs text-muted-foreground ring-1 ring-border/60 break-all">
                    {href}
                </div>

                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline" className="btn-tactile cursor-pointer">
                            {t.externalLinkCancel}
                        </Button>
                    </DialogClose>
                    <Button asChild className="btn-sheen">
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

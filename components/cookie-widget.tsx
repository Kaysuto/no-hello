"use client"

import { Cookie, ShieldCheck } from "lucide-react"
import { motion } from "framer-motion"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { useTranslation } from "@/components/translation-context"
import { cookieWidgetInitial } from "@/lib/animations"

export function CookieWidget() {
    const { t } = useTranslation()

    return (
        <Dialog>
            <motion.div
                initial="hidden"
                animate="visible"
                variants={cookieWidgetInitial}
                className="fixed bottom-5 left-5 z-40"
            >
                <DialogTrigger asChild>
                    <button
                        type="button"
                        aria-label={t.cookiePrivacy}
                        className="btn-tactile group/privacy flex h-11 items-center rounded-full border border-border/70 bg-card/90 px-3 text-muted-foreground shadow-md ring-1 ring-foreground/5 backdrop-blur-md hover:border-foreground/20 hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/30 cursor-pointer touch-manipulation"
                    >
                        <Cookie className="h-5 w-5 shrink-0" aria-hidden="true" />
                        <span className="grid grid-cols-[0fr] transition-[grid-template-columns,opacity] duration-200 ease-(--ease-out) opacity-0 group-hover/privacy:grid-cols-[1fr] group-hover/privacy:opacity-100 group-focus-visible/privacy:grid-cols-[1fr] group-focus-visible/privacy:opacity-100">
                            <span className="overflow-hidden whitespace-nowrap pl-0 pr-0 transition-[padding] duration-200 ease-(--ease-out) group-hover/privacy:pl-2 group-hover/privacy:pr-1 group-focus-visible/privacy:pl-2 group-focus-visible/privacy:pr-1 text-sm font-medium">
                                {t.cookiePrivacy}
                            </span>
                        </span>
                    </button>
                </DialogTrigger>
            </motion.div>

            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <div className="flex items-center gap-3 mb-1">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary ring-1 ring-foreground/8 text-foreground">
                            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <DialogTitle className="text-lg font-semibold">
                            {t.cookieTitle}
                        </DialogTitle>
                    </div>
                    <DialogDescription className="sr-only">
                        {t.cookiePrivacy}
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
                    <div className="rounded-xl bg-secondary/45 p-3.5 ring-1 ring-foreground/5 space-y-1">
                        <p className="font-semibold text-foreground">{t.cookieSection1Title}</p>
                        <p>{t.cookieSection1Body}</p>
                    </div>
                    <div className="rounded-xl bg-secondary/45 p-3.5 ring-1 ring-foreground/5 space-y-1">
                        <p className="font-semibold text-foreground">{t.cookieSection2Title}</p>
                        <p>{t.cookieSection2Body}</p>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}

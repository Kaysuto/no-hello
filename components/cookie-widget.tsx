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
                        className="keycap group/privacy flex h-11 items-center rounded-full px-3 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/30 cursor-pointer touch-manipulation"
                    >
                        <Cookie className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                        <span className="grid grid-cols-[0fr] transition-[grid-template-columns,opacity] duration-200 ease-(--ease-out) opacity-0 group-hover/privacy:grid-cols-[1fr] group-hover/privacy:opacity-100 group-focus-visible/privacy:grid-cols-[1fr] group-focus-visible/privacy:opacity-100">
                            <span className="overflow-hidden whitespace-nowrap pl-0 pr-0 transition-[padding] duration-200 ease-(--ease-out) group-hover/privacy:pl-2 group-hover/privacy:pr-1 group-focus-visible/privacy:pl-2 group-focus-visible/privacy:pr-1 text-xs font-medium">
                                {t.cookiePrivacy}
                            </span>
                        </span>
                    </button>
                </DialogTrigger>
            </motion.div>

            <DialogContent className="surface-elevated sm:max-w-md rounded-2xl">
                <DialogHeader>
                    <div className="flex items-center gap-3 mb-1">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 ring-1 ring-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                            <ShieldCheck className="h-4.5 w-4.5" aria-hidden="true" />
                        </span>
                        <DialogTitle className="text-base font-semibold tracking-tight">
                            {t.cookieTitle}
                        </DialogTitle>
                    </div>
                    <DialogDescription className="sr-only">
                        {t.cookiePrivacy}
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                    <div className="rounded-xl bg-secondary/40 p-4 ring-1 ring-foreground/6 space-y-1">
                        <p className="font-semibold text-foreground">
                            {t.cookieSection1Title}
                        </p>
                        <p>{t.cookieSection1Body}</p>
                    </div>
                    <div className="rounded-xl bg-secondary/40 p-4 ring-1 ring-foreground/6 space-y-1">
                        <p className="font-semibold text-foreground">
                            {t.cookieSection2Title}
                        </p>
                        <p>{t.cookieSection2Body}</p>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}

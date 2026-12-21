"use client"

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { useTranslation } from "@/components/translation-context"

export function CookieWidget() {
    const { t } = useTranslation()

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="ghost" className="pressable h-11 cursor-pointer px-3 text-base">
                    {t.cookiePrivacy}
                </Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="font-display text-xl font-bold tracking-tight">{t.cookieTitle}</DialogTitle>
                    <DialogDescription className="sr-only">{t.cookiePrivacy}</DialogDescription>
                </DialogHeader>

                <dl className="space-y-4 text-base leading-normal">
                    <div>
                        <dt className="font-bold">{t.cookieSection1Title}</dt>
                        <dd>{t.cookieSection1Body}</dd>
                    </div>
                    <div>
                        <dt className="font-bold">{t.cookieSection2Title}</dt>
                        <dd>{t.cookieSection2Body}</dd>
                    </div>
                </dl>
            </DialogContent>
        </Dialog>
    )
}

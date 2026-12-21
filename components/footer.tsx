"use client"

import { Heart } from "lucide-react"
import { useTranslation } from "@/components/translation-context"
import { CookieWidget } from "@/components/cookie-widget"
import { ExternalLink } from "@/components/external-link"
import { GithubIcon } from "@/components/github-icon"
import { Logo } from "@/components/logo"
import { TranslationSelector } from "@/components/translation-selector"
import { EXTERNAL_LINKS } from "@/lib/constants"

const creditLinkClass = "underline decoration-1 underline-offset-4"

export function Footer() {
    const { t } = useTranslation()

    return (
        <footer className="border-t border-foreground">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
                <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
                    <Logo />
                    <div className="-mx-3 flex flex-wrap items-center">
                        <TranslationSelector />
                        <CookieWidget />
                        <ExternalLink
                            href={EXTERNAL_LINKS.GITHUB_REPO}
                            label="GitHub"
                            className="h-11 gap-2 px-3 font-medium"
                        >
                            <GithubIcon className="size-4" />
                            GitHub
                        </ExternalLink>
                    </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                    <p>
                        {t.footerMadeWith}
                        <Heart aria-hidden="true" className="inline size-3.5 fill-current align-[-0.15em]" />
                        {t.footerBy}
                        <ExternalLink href={EXTERNAL_LINKS.AUTHOR_WEBSITE} label="Kaysuto" className={creditLinkClass}>
                            Kaysuto
                        </ExternalLink>
                    </p>
                    <p>
                        {t.footerInspiredBy}
                        <ExternalLink href={EXTERNAL_LINKS.NOHELLO_NET} label="nohello.net" className={creditLinkClass}>
                            nohello.net
                        </ExternalLink>
                    </p>
                    <p>
                        {t.footerRebuiltWith}
                        <ExternalLink href={EXTERNAL_LINKS.NEXTJS} label="Next.js" className={creditLinkClass}>
                            Next.js
                        </ExternalLink>
                        {" & "}
                        <ExternalLink href={EXTERNAL_LINKS.SHADCN} label="Shadcn/ui" className={creditLinkClass}>
                            Shadcn
                        </ExternalLink>
                    </p>
                </div>
            </div>
        </footer>
    )
}

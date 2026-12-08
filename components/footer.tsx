"use client"

import Image from "next/image"
import { useTranslation } from "@/components/translation-context"
import { ExternalLink } from "@/components/external-link"
import { AnimatedHeart } from "@/components/animated-heart"
import { CopyButton } from "@/components/copy-button"
import { GithubIcon } from "@/components/github-icon"
import { TranslationSelector } from "@/components/translation-selector"
import { NAV_SECTIONS } from "@/components/navbar/nav-sections"
import { EXTERNAL_LINKS } from "@/lib/constants"
import { useScrollToSection } from "@/lib/hooks/use-scroll-to-section"

export function Footer() {
    const { t } = useTranslation()
    const scrollTo = useScrollToSection()

    return (
        <footer className="relative mt-16 border-t border-border/60 bg-secondary/20">
            <div className="max-w-5xl mx-auto px-6 lg:px-8 py-10 space-y-8">
                {/* Top row — Brand & quick copy + Navigation & preferences */}
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
                    {/* Brand block */}
                    <div className="space-y-3 max-w-sm">
                        <div className="flex items-center gap-2.5">
                            <Image
                                src="/icon.png"
                                alt="No Hello"
                                width={26}
                                height={26}
                                className="rounded-lg ring-1 ring-foreground/10 shrink-0"
                            />
                            <span className="text-sm font-semibold tracking-tight text-foreground">
                                No Hello
                            </span>
                            <span className="font-mono text-[11px] text-muted-foreground/70">
                                / {EXTERNAL_LINKS.SITE_DISPLAY}
                            </span>
                        </div>

                        <p className="text-xs text-muted-foreground leading-relaxed">
                            {t.headerDesc}
                        </p>

                        <div className="pt-0.5">
                            <CopyButton
                                text={EXTERNAL_LINKS.SITE_URL}
                                label={EXTERNAL_LINKS.SITE_DISPLAY}
                                toastTitle={t.usageLinkCopied}
                                toastDescription={t.usageLinkCopiedDesc}
                                variant="outline"
                                size="sm"
                                icon="link"
                                className="font-mono text-xs h-8 px-3"
                            />
                        </div>
                    </div>

                    {/* Right side — Section links + Language & GitHub */}
                    <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end justify-between gap-5">
                        <nav
                            aria-label={t.menuNavigation}
                            className="flex items-center gap-1 flex-wrap"
                        >
                            {NAV_SECTIONS.map(({ id, labelKey }) => (
                                <button
                                    key={id}
                                    type="button"
                                    onClick={() => scrollTo(id)}
                                    className="btn-tactile text-xs font-medium text-muted-foreground hover:text-foreground cursor-pointer px-2.5 py-1.5 rounded-lg hover:bg-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
                                >
                                    {t[labelKey]}
                                </button>
                            ))}
                        </nav>

                        <div className="flex items-center gap-2.5">
                            <TranslationSelector />
                            <span className="h-3.5 w-px bg-border/70" aria-hidden="true" />
                            <ExternalLink
                                href={EXTERNAL_LINKS.GITHUB_REPO}
                                label="GitHub"
                                className="btn-tactile inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted/70 no-underline hover:no-underline"
                            >
                                <GithubIcon className="h-3.5 w-3.5" />
                                <span>GitHub</span>
                            </ExternalLink>
                        </div>
                    </div>
                </div>

                {/* Bottom hairline — Attribution */}
                <div className="pt-6 border-t border-border/50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-muted-foreground/70">
                    <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="inline-flex items-center gap-1">
                            {t.footerMadeWith} <AnimatedHeart /> {t.footerBy}
                            <ExternalLink
                                href={EXTERNAL_LINKS.AUTHOR_WEBSITE}
                                label="Kaysuto"
                                className="hover:text-foreground transition-colors ml-0.5"
                            >
                                Kaysuto
                            </ExternalLink>
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                            {t.footerInspiredBy}
                            <ExternalLink
                                href={EXTERNAL_LINKS.NOHELLO_NET}
                                label="nohello.net"
                                className="hover:text-foreground transition-colors ml-0.5"
                            >
                                nohello.net
                            </ExternalLink>
                        </span>
                    </div>

                    <div className="flex items-center gap-1 font-mono text-[11px] text-muted-foreground/60">
                        <span>{t.footerRebuiltWith}</span>
                        <ExternalLink
                            href={EXTERNAL_LINKS.NEXTJS}
                            label="Next.js"
                            className="hover:text-foreground transition-colors"
                        >
                            Next.js
                        </ExternalLink>
                        <span>&amp;</span>
                        <ExternalLink
                            href={EXTERNAL_LINKS.SHADCN}
                            label="Shadcn/ui"
                            className="hover:text-foreground transition-colors"
                        >
                            Shadcn
                        </ExternalLink>
                    </div>
                </div>
            </div>
        </footer>
    )
}

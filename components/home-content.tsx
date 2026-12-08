"use client"

import { Navbar } from "@/components/navbar/navbar"
import { useTranslation } from "@/components/translation-context"
import { ComparisonSection } from "@/components/comparison-section"
import { ConceptExplanation } from "@/components/concept-explanation"
import { UsageSection } from "@/components/usage-section"
import { TypingText } from "@/components/typing-text"
import { CopyButton } from "@/components/copy-button"
import { Button } from "@/components/ui/button"
import { Eye } from "lucide-react"
import { motion } from "framer-motion"
import { fadeInUp, heroActionsAnimation, heroAnimation } from "@/lib/animations"
import { SECTION_IDS } from "@/lib/constants"
import { useScrollToSection } from "@/lib/hooks/use-scroll-to-section"

export function HomeContent() {
    const { t } = useTranslation()
    const scrollTo = useScrollToSection()

    return (
        <div className="min-h-screen bg-background relative overflow-x-clip selection:bg-ring/20">
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-60 focus:rounded-xl focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:shadow-lg focus:outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
            >
                {t.skipToContent}
            </a>

            <Navbar />

            {/* No background blobs — clean Rhea neutral look */}

            <main id="main-content" className="relative z-10">
                {/* ── Hero ───────────────────────────────────────────── */}
                <motion.section
                    initial="hidden"
                    animate="visible"
                    variants={heroAnimation}
                    className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 lg:px-8"
                >
                    {/* Subtle radially masked dot matrix (Kinetic Workbench cue, Rhea tone) */}
                    <div
                        aria-hidden="true"
                        className="bg-dot-subtle pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_65%_at_50%_45%,#000_25%,transparent_100%)]"
                    />

                    <div className="space-y-6 max-w-4xl mx-auto">
                        {/* H1 */}
                        <h1 className="font-bold tracking-[-0.035em] leading-[1.06]">
                            <span className="block text-4xl md:text-6xl lg:text-[4.25rem] text-foreground">
                                {t.headerLine1}
                            </span>
                            <span className="block text-4xl md:text-6xl lg:text-[4.25rem] mt-1">
                                <span className="text-foreground">
                                    {t.headerLine2}{" "}
                                </span>
                                <span className="relative inline-block">
                                    <span className="italic text-muted-foreground">&ldquo;<TypingText
                                        words={["Bonjour", "Hello", "Hola", "Hallo", "Ciao", "Olá", "Namaste", "Salaam", "Konnichiwa", "Ni Hao"]}
                                        className="not-italic"
                                    />&rdquo;</span>
                                    <svg
                                        aria-hidden="true"
                                        viewBox="0 0 120 10"
                                        preserveAspectRatio="none"
                                        className="pointer-events-none absolute -left-1 -right-1 top-[55%] h-2 w-[calc(100%+0.5rem)] text-rose-500/75 dark:text-rose-400/75"
                                    >
                                        <path
                                            d="M2 6.5 Q60 2 118 5.5"
                                            stroke="currentColor"
                                            strokeWidth="2.6"
                                            strokeLinecap="round"
                                            fill="none"
                                        />
                                    </svg>
                                </span>
                            </span>
                        </h1>

                        <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
                            {t.headerDesc}
                        </p>

                        {/* CTAs */}
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={heroActionsAnimation}
                            className="flex flex-col sm:flex-row gap-2.5 justify-center items-center pt-1"
                        >
                            <Button
                                size="lg"
                                onClick={() => scrollTo(SECTION_IDS.COMPARISON)}
                                className="btn-sheen group/hero-cta gap-2 w-full sm:w-auto cursor-pointer"
                            >
                                <Eye className="h-4 w-4 transition-transform duration-200 ease-(--ease-out) group-hover/hero-cta:scale-105" />
                                {t.heroCtaSeeExample}
                            </Button>
                            <CopyButton
                                text={t.shareCustomMsg}
                                label={t.heroCtaShare}
                                toastTitle={t.shareMsgCopied}
                                toastDescription={t.shareMsgDesc}
                                variant="outline"
                                size="lg"
                                className="w-full sm:w-auto"
                            />
                        </motion.div>
                    </div>

                    {/* Sober pure-CSS scroll cue */}
                    <button
                        type="button"
                        aria-label={t.scrollToExample}
                        onClick={() => scrollTo(SECTION_IDS.COMPARISON)}
                        className="btn-tactile absolute bottom-9 left-1/2 -translate-x-1/2 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-muted-foreground/50 hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/30 cursor-pointer touch-manipulation"
                    >
                        <span
                            aria-hidden="true"
                            className="flex h-7 w-4.5 justify-center rounded-full border border-current/70 pt-1.5"
                        >
                            <span className="scroll-cue-dot h-1.5 w-0.5 rounded-full bg-current" />
                        </span>
                    </button>
                </motion.section>

                {/* ── Comparison ─────────────────────────────────────── */}
                <motion.section
                    id={SECTION_IDS.COMPARISON}
                    className="py-24 scroll-mt-20"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeInUp}
                >
                    <div className="max-w-7xl mx-auto px-6 lg:px-8">
                        <div className="text-center mb-8">
                            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">{t.compSectionDesc}</p>
                            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{t.compSectionTitle}</h2>
                        </div>
                        <ComparisonSection />
                    </div>
                </motion.section>

                {/* ── Concept ────────────────────────────────────────── */}
                <section id={SECTION_IDS.EXPLANATION} className="py-24 scroll-mt-20 bg-secondary/30">
                    <ConceptExplanation />
                </section>

                {/* ── Usage ──────────────────────────────────────────── */}
                <section id={SECTION_IDS.USAGE} className="py-24 scroll-mt-20">
                    <UsageSection />
                </section>
            </main>
        </div>
    )
}

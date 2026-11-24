"use client"

import { Navbar } from "@/components/navbar/navbar"
import { useTranslation } from "@/components/translation-context"
import { ComparisonSection } from "@/components/comparison-section"
import { ConceptExplanation } from "@/components/concept-explanation"
import { UsageSection } from "@/components/usage-section"
import { QuizGame } from "@/components/quiz/quiz-game"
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
                    <div className="space-y-7 max-w-4xl mx-auto">
                        {/* H1 */}
                        <h1 className="font-black tracking-tight leading-[1.05]">
                            <span className="block text-4xl md:text-6xl lg:text-7xl text-foreground">
                                {t.headerLine1}
                            </span>
                            <span className="block text-4xl md:text-6xl lg:text-7xl mt-1">
                                <span className="text-foreground">
                                    {t.headerLine2}{" "}
                                </span>
                                <span className="relative">
                                    <span className="italic text-muted-foreground">&ldquo;<TypingText
                                        words={["Bonjour", "Hello", "Hola", "Hallo", "Ciao", "Olá", "Namaste", "Salaam", "Konnichiwa", "Ni Hao"]}
                                        className="not-italic"
                                    />&rdquo;</span>
                                </span>
                            </span>
                        </h1>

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
                        <div className="text-center mb-12">
                            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">{t.compSectionDesc}</p>
                            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{t.compSectionTitle}</h2>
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

                {/* ── Quiz ───────────────────────────────────────────── */}
                <motion.section
                    id={SECTION_IDS.QUIZ}
                    className="py-24 scroll-mt-20 bg-secondary/30"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeInUp}
                >
                    <div className="max-w-7xl mx-auto px-6 lg:px-8">
                        <QuizGame />
                    </div>
                </motion.section>
            </main>
        </div>
    )
}

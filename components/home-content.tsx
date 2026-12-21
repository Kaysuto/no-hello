"use client"

import { motion } from "framer-motion"
import { Navbar } from "@/components/navbar/navbar"
import { useTranslation } from "@/components/translation-context"
import { ComparisonSection } from "@/components/comparison-section"
import { ConceptExplanation } from "@/components/concept-explanation"
import { UsageSection } from "@/components/usage-section"
import { TypingText } from "@/components/typing-text"
import { CopyButton } from "@/components/copy-button"
import { Button } from "@/components/ui/button"
import { heroBubble } from "@/lib/animations"
import { SECTION_IDS } from "@/lib/constants"
import { useScrollToSection } from "@/lib/hooks/use-scroll-to-section"

const GREETINGS = ["Bonjour", "Hello", "Hola", "Hallo", "Ciao", "Olá", "Namaste", "Salaam", "Konnichiwa", "Ni Hao"]

export function HomeContent() {
    const { t } = useTranslation()
    const scrollTo = useScrollToSection()

    return (
        <>
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-60 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:font-medium focus:text-primary-foreground"
            >
                {t.skipToContent}
            </a>

            <Navbar />

            <main id="main-content" className="overflow-x-clip">
                <section className="mx-auto max-w-6xl px-5 pt-8 pb-14 sm:px-8 sm:pt-12 lg:pb-20">
                    <h1 className="font-display text-[clamp(2rem,9.4vw,7rem)] leading-[1.02] font-bold tracking-[-0.035em]">
                        <span className="block">{t.headerLine1}</span>
                        <span className="block">
                            {t.headerLine2}
                            <span className="sr-only"> {t.headerItalic}</span>
                        </span>
                    </h1>

                    <div className="mt-5 grid items-end gap-x-12 gap-y-8 sm:mt-8 lg:grid-cols-[minmax(20rem,1fr)_auto]">
                        {/* The lonely message, sent from the right like in any chat */}
                        <motion.div
                            aria-hidden="true"
                            initial="hidden"
                            animate="visible"
                            variants={heroBubble}
                            className="ml-auto min-w-[2.6em] origin-bottom-right rounded-[0.38em] rounded-br-[0.08em] bg-primary px-[0.38em] pt-[0.1em] pb-[0.2em] font-display text-[clamp(2.75rem,12vw,7.5rem)] leading-[1.1] font-bold tracking-[-0.035em] whitespace-nowrap text-primary-foreground lg:order-last"
                        >
                            <TypingText words={GREETINGS} />
                        </motion.div>

                        <div className="space-y-7">
                            <p className="max-w-[24rem] text-lg leading-snug text-pretty sm:text-xl">{t.headerDesc}</p>
                            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                                <Button
                                    size="lg"
                                    onClick={() => scrollTo(SECTION_IDS.COMPARISON)}
                                    className="pressable h-12 cursor-pointer px-6 text-base"
                                >
                                    {t.heroCtaSeeExample}
                                </Button>
                                <CopyButton
                                    text={t.shareCustomMsg}
                                    label={t.heroCtaShare}
                                    toastTitle={t.shareMsgCopied}
                                    toastDescription={t.shareMsgDesc}
                                    className="h-12 px-6 text-base"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                <section id={SECTION_IDS.COMPARISON} className="scroll-mt-20 pb-14 lg:pb-20">
                    <ComparisonSection />
                </section>

                <section
                    id={SECTION_IDS.EXPLANATION}
                    className="reverse scroll-mt-16 bg-background py-12 text-foreground lg:py-16"
                >
                    <ConceptExplanation />
                </section>

                <section id={SECTION_IDS.USAGE} className="scroll-mt-16 py-12 lg:py-16">
                    <UsageSection />
                </section>
            </main>
        </>
    )
}

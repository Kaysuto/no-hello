"use client"

import { useTranslation } from "@/components/translation-context"
import { Logo } from "@/components/logo"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  const { t } = useTranslation()

  return (
    <main className="mx-auto flex min-h-[75dvh] max-w-6xl flex-col items-start px-5 sm:px-8">
      <div className="flex h-16 items-center">
        <Logo />
      </div>
      <h1 className="mt-16 max-w-[14ch] font-display text-[clamp(2.25rem,8vw,5.5rem)] leading-[1.02] font-bold tracking-[-0.035em]">
        {t.notFoundTitle}
      </h1>
      <Button asChild size="lg" className="pressable mt-10 h-12 px-6 text-base">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a full load also recovers from a stale build */}
        <a href="/">{t.notFoundHome}</a>
      </Button>
    </main>
  )
}

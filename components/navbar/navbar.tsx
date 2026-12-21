"use client"

import { useState } from "react"
import { Logo } from "@/components/logo"
import { useScrollToSection } from "@/lib/hooks/use-scroll-to-section"
import { useTranslation } from "@/components/translation-context"
import { MobileMenu } from "./mobile-menu"
import { DesktopNav } from "./desktop-nav"

export function Navbar() {
  const [open, setOpen] = useState(false)
  const scrollTo = useScrollToSection()
  const { t } = useTranslation()

  const handleNavigate = (sectionId: string) => {
    scrollTo(sectionId, () => setOpen(false))
  }

  return (
    <header className="sticky top-0 z-40 bg-background">
      <nav
        aria-label={t.navMainLabel}
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <Logo />
        <MobileMenu open={open} onOpenChange={setOpen} onNavigate={handleNavigate} />
        <DesktopNav onNavigate={handleNavigate} />
      </nav>
    </header>
  )
}

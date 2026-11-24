"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { navbarAnimation } from "@/lib/animations"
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
    <motion.nav
      aria-label={t.navMainLabel}
      initial="hidden"
      animate="visible"
      variants={navbarAnimation}
      className="fixed top-0 md:top-6 inset-x-0 z-50 flex justify-end md:justify-center px-4 pt-4 md:p-0 pointer-events-none"
    >
      <div className="pointer-events-auto flex items-center gap-1 bg-background/85 backdrop-blur-xl shadow-md border border-border/70 ring-1 ring-foreground/5 dark:border-foreground/10 w-auto h-auto p-1.5 rounded-xl md:rounded-2xl">
        <MobileMenu
          open={open}
          onOpenChange={setOpen}
          onNavigate={handleNavigate}
        />
        <DesktopNav onNavigate={handleNavigate} />
      </div>
    </motion.nav>
  )
}

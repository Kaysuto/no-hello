"use client"

import { ShareButton } from "@/components/share-button"
import { ThemeToggle } from "@/components/theme-toggle"
import { ExternalLink } from "@/components/external-link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"
import { Menu } from "lucide-react"
import { GithubIcon } from "@/components/github-icon"
import { useTranslation } from "@/components/translation-context"
import { EXTERNAL_LINKS } from "@/lib/constants"
import { useActiveSection } from "@/lib/hooks/use-active-section"
import { NAV_SECTION_IDS, NAV_SECTIONS } from "./nav-sections"

interface MobileMenuProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onNavigate: (sectionId: string) => void
}

export function MobileMenu({ open, onOpenChange, onNavigate }: MobileMenuProps) {
  const { t } = useTranslation()
  const activeSection = useActiveSection(NAV_SECTION_IDS)

  return (
    <div className="-mr-2 md:hidden">
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetTrigger asChild>
          <Button variant="ghost" aria-label={t.menuOpenLabel} className="pressable size-11 cursor-pointer">
            <Menu className="size-6" aria-hidden="true" />
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="w-75 px-3 pt-16 pb-6 sm:w-100">
          <SheetTitle className="sr-only">{t.menuNavigation}</SheetTitle>
          <div className="flex h-full flex-col">
            {NAV_SECTIONS.map(({ id, labelKey }) => (
              <Button
                key={id}
                variant="ghost"
                onClick={() => onNavigate(id)}
                aria-current={activeSection === id ? "location" : undefined}
                className="pressable h-14 w-full cursor-pointer justify-start px-3 font-display text-2xl font-bold decoration-2 underline-offset-8 aria-[current]:underline"
              >
                {t[labelKey]}
              </Button>
            ))}

            <div className="mt-auto flex flex-col">
              <ThemeToggle expanded />
              <ShareButton />
              <ExternalLink
                href={EXTERNAL_LINKS.GITHUB_REPO}
                label="GitHub/Kaysuto"
                className="h-12 w-full gap-3 px-3 text-base font-medium"
              >
                <GithubIcon className="size-4 shrink-0" />
                GitHub
              </ExternalLink>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}

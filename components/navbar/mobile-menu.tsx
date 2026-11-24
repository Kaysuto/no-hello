"use client"

import { TranslationSelector } from "@/components/translation-selector"
import { ShareButton } from "@/components/share-button"
import { ThemeToggle } from "@/components/theme-toggle"
import { ExternalLink } from "@/components/external-link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"
import { Menu, BookOpen, CircleHelp, MessagesSquare, Link2 } from "lucide-react"
import { GithubIcon } from "@/components/github-icon"
import { useTranslation } from "@/components/translation-context"
import { SECTION_IDS, EXTERNAL_LINKS } from "@/lib/constants"
import { useActiveSection } from "@/lib/hooks/use-active-section"

const TRACKED_SECTIONS = [
  SECTION_IDS.COMPARISON,
  SECTION_IDS.EXPLANATION,
  SECTION_IDS.USAGE,
  SECTION_IDS.QUIZ,
] as const

const navRowClass =
  "btn-tactile inline-flex items-center justify-start h-12 px-4 w-full gap-3 rounded-2xl text-base font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 no-underline hover:no-underline"
const sectionLabelClass = "px-4 pb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider"

interface MobileMenuProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onNavigate: (sectionId: string) => void
}

export function MobileMenu({ open, onOpenChange, onNavigate }: MobileMenuProps) {
  const { t } = useTranslation()
  const activeSection = useActiveSection(TRACKED_SECTIONS)

  const sections = [
    { id: SECTION_IDS.COMPARISON,  label: t.navExample, Icon: MessagesSquare },
    { id: SECTION_IDS.EXPLANATION, label: t.navConcept, Icon: BookOpen       },
    { id: SECTION_IDS.USAGE,       label: t.navUsage,   Icon: Link2          },
    { id: SECTION_IDS.QUIZ,        label: t.navQuiz,    Icon: CircleHelp     },
  ]

  return (
    <div className="md:hidden">
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            aria-label={t.menuOpenLabel}
            className="btn-tactile h-9 w-9 cursor-pointer"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="w-75 sm:w-100 pt-12 pb-6">
          <SheetTitle className="sr-only">{t.menuNavigation}</SheetTitle>
          <div className="flex flex-col h-full">
            {/* Group 1 — Section navigation */}
            <div className="flex flex-col gap-1">
              <div className={sectionLabelClass}>{t.menuNavigation}</div>
              {sections.map((s) => {
                const { Icon } = s
                const isActive = activeSection === s.id
                return (
                  <Button
                    key={s.id}
                    variant="ghost"
                    onClick={() => onNavigate(s.id)}
                    className={`btn-tactile justify-start text-base h-12 px-4 w-full gap-3 cursor-pointer ${
                      isActive ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"
                    }`}
                    aria-current={isActive ? "location" : undefined}
                  >
                    <Icon
                      className={`h-5 w-5 ${isActive ? "opacity-100 text-primary" : "opacity-70"}`}
                      aria-hidden="true"
                    />
                    {s.label}
                  </Button>
                )
              })}
            </div>

            {/* Group 2 — User preferences */}
            <div className="mt-6 flex flex-col gap-1">
              <div className={sectionLabelClass}>{t.menuPreferences}</div>
              <ThemeToggle expanded />
              <TranslationSelector expanded />
            </div>

            {/* Group 3 — Actions and external links (pinned to the bottom) */}
            <div className="mt-auto flex flex-col gap-1">
              <div className="h-px bg-border my-4 mx-4" />
              <div className={sectionLabelClass}>{t.menuLinks}</div>
              <ShareButton showLabel />
              <ExternalLink
                href={EXTERNAL_LINKS.GITHUB_REPO}
                label="GitHub/Kaysuto"
                className={navRowClass}
              >
                <GithubIcon className="h-5 w-5 shrink-0 opacity-70" />
                <span>GitHub</span>
              </ExternalLink>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}

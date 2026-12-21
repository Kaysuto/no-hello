"use client"

import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { useTranslation } from "@/components/translation-context"
import { useActiveSection } from "@/lib/hooks/use-active-section"
import { NAV_SECTION_IDS, NAV_SECTIONS } from "./nav-sections"

interface DesktopNavProps {
  onNavigate: (sectionId: string) => void
}

export function DesktopNav({ onNavigate }: DesktopNavProps) {
  const { t } = useTranslation()
  const activeSection = useActiveSection(NAV_SECTION_IDS)

  return (
    <div className="-mr-2 hidden items-center gap-1 md:flex">
      {NAV_SECTIONS.map(({ id, labelKey }) => (
        <Button
          key={id}
          variant="ghost"
          onClick={() => onNavigate(id)}
          aria-current={activeSection === id ? "location" : undefined}
          className="pressable h-11 cursor-pointer px-3 text-base decoration-2 underline-offset-8 aria-[current]:underline"
        >
          {t[labelKey]}
        </Button>
      ))}
      <ThemeToggle />
    </div>
  )
}

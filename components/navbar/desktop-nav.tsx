"use client"

import { useLayoutEffect, useRef } from "react"
import { TranslationSelector } from "@/components/translation-selector"
import { ThemeToggle } from "@/components/theme-toggle"
import { MessagesSquare, BookOpen, Link2, CircleHelp } from "lucide-react"
import { useTranslation } from "@/components/translation-context"
import { SECTION_IDS } from "@/lib/constants"
import { useActiveSection } from "@/lib/hooks/use-active-section"

interface DesktopNavProps {
  onNavigate: (sectionId: string) => void
}

function Divider() {
  return <div className="h-4 w-px bg-border mx-1.5 hidden md:block" aria-hidden="true" />
}

const TRACKED_SECTIONS = [
  SECTION_IDS.COMPARISON,
  SECTION_IDS.EXPLANATION,
  SECTION_IDS.USAGE,
  SECTION_IDS.QUIZ,
] as const

export function DesktopNav({ onNavigate }: DesktopNavProps) {
  const { t, language } = useTranslation()
  const activeSection = useActiveSection(TRACKED_SECTIONS)
  const containerRef = useRef<HTMLDivElement>(null)
  const pillRef = useRef<HTMLSpanElement>(null)
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  const sections = [
    { id: SECTION_IDS.COMPARISON,  label: t.navExample, Icon: MessagesSquare },
    { id: SECTION_IDS.EXPLANATION, label: t.navConcept, Icon: BookOpen       },
    { id: SECTION_IDS.USAGE,       label: t.navUsage,   Icon: Link2          },
    { id: SECTION_IDS.QUIZ,        label: t.navQuiz,    Icon: CircleHelp     },
  ]

  useLayoutEffect(() => {
    const pill = pillRef.current
    const container = containerRef.current
    if (!pill || !container) return

    const updatePill = () => {
      const target = activeSection ? buttonRefs.current[activeSection] : null
      if (!target) {
        pill.style.opacity = "0"
        return
      }
      pill.style.transform = `translate3d(${target.offsetLeft}px, 0, 0)`
      pill.style.width = `${target.offsetWidth}px`
      pill.style.opacity = "1"
    }

    updatePill()

    if (typeof ResizeObserver === "undefined") return
    const observer = new ResizeObserver(updatePill)
    observer.observe(container)
    return () => observer.disconnect()
  }, [activeSection, language])

  return (
    <>
      {/* Group 1 — Section navigation with pure-CSS sliding active pill */}
      <div ref={containerRef} className="relative hidden md:flex items-center gap-0.5">
        <span
          ref={pillRef}
          aria-hidden="true"
          style={{ opacity: 0, width: 0 }}
          className="pointer-events-none absolute top-0 left-0 h-9 rounded-lg bg-muted ring-1 ring-foreground/5 transition-[transform,width,opacity] duration-220 ease-(--ease-out)"
        />

        {sections.map((s) => {
          const isActive = activeSection === s.id
          const { Icon } = s
          return (
            <button
              key={s.id}
              type="button"
              ref={(el) => {
                buttonRefs.current[s.id] = el
              }}
              onClick={() => onNavigate(s.id)}
              aria-current={isActive ? "location" : undefined}
              className={`btn-tactile relative z-10 h-9 px-3 rounded-lg text-sm font-medium cursor-pointer flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 ${
                isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{s.label}</span>
            </button>
          )
        })}
      </div>

      <Divider />

      {/* Group 2 — User preferences (theme, language) */}
      <div className="hidden md:flex items-center gap-0.5">
        <ThemeToggle />
        <TranslationSelector />
      </div>
    </>
  )
}

import { BookOpen, CircleHelp, Link2, MessagesSquare } from "lucide-react"
import { SECTION_IDS } from "@/lib/constants"

// Shared by the desktop nav, the mobile menu and the footer; labelKey indexes the translation map
export const NAV_SECTIONS = [
  { id: SECTION_IDS.COMPARISON, labelKey: "navExample", Icon: MessagesSquare },
  { id: SECTION_IDS.EXPLANATION, labelKey: "navConcept", Icon: BookOpen },
  { id: SECTION_IDS.USAGE, labelKey: "navUsage", Icon: Link2 },
  { id: SECTION_IDS.QUIZ, labelKey: "navQuiz", Icon: CircleHelp },
] as const

export const NAV_SECTION_IDS = NAV_SECTIONS.map((s) => s.id)

import { SECTION_IDS } from "@/lib/constants"

// Shared by the desktop nav and the mobile menu; labelKey indexes the translation map
export const NAV_SECTIONS = [
  { id: SECTION_IDS.COMPARISON, labelKey: "navExample" },
  { id: SECTION_IDS.EXPLANATION, labelKey: "navConcept" },
  { id: SECTION_IDS.USAGE, labelKey: "navUsage" },
] as const

export const NAV_SECTION_IDS = NAV_SECTIONS.map((s) => s.id)

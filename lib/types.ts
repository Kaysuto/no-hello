/**
 * Shared TypeScript type definitions
 */

// Comparison time scale
export type ComparisonScenarioKey = 'hello' | 'minute' | 'context'

export interface ComparisonThread {
  key: ComparisonScenarioKey
  label: string
  /** `at` is the minute after 10:00, from 0 to 6 */
  messages: { at: number; fromYou: boolean; text: string }[]
  /** Minutes the colleague waits before knowing the question */
  lost: number
  note: string
  /** Share of the colleague's focus left, in percent */
  focus: number
  status: string
}

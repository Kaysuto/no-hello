/**
 * Centralized Framer Motion animation variants.
 * All transitions are embedded inside variants (no inline transition props in JSX).
 */

import { Variants } from 'framer-motion'

// Hero bubble: pops from the corner it is "sent" from. No opacity, so it is visible without JavaScript.
export const heroBubble: Variants = {
  hidden: { scale: 0.92 },
  visible: {
    scale: 1,
    transition: { type: 'spring', duration: 0.5, bounce: 0.25 },
  },
}

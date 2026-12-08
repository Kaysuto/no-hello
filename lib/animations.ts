/**
 * Centralized Framer Motion animation variants
 * Used across multiple components for consistency.
 * All transitions are embedded inside variants (no inline transition props in JSX).
 */

import { Variants } from 'framer-motion'

// Strong custom ease-out curve (Emil Kowalski design engineering curve)
const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1]

// Section scroll reveal
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE_OUT },
  },
}

// Hero section & actions
export const heroAnimation: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_OUT },
  },
}

export const heroActionsAnimation: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay: 0.22, duration: 0.4, ease: EASE_OUT },
  },
}

// Navbar entrance
export const navbarAnimation: Variants = {
  hidden: { y: -24, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.45, ease: EASE_OUT },
  },
}

// Concept explanation heading & step cards
export const conceptCard: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: EASE_OUT },
  },
}

export const conceptList: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
    },
  },
}

export const conceptStep: Variants = {
  hidden: { opacity: 0, x: -12 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.38, ease: EASE_OUT },
  },
}

// Floating privacy pill entrance
export const cookieWidgetInitial: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 8 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { delay: 0.3, duration: 0.3, ease: EASE_OUT },
  },
}

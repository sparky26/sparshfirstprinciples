import type { Variants, Transition } from 'framer-motion'

const spring: Transition = { type: 'spring', stiffness: 300, damping: 30 }

export const pageVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: spring,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -80 : 80,
    opacity: 0,
    transition: { duration: 0.2 },
  }),
}

export const scrollRevealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
}

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 400, damping: 25 },
  },
}

export const cardHover = {
  y: -4,
  boxShadow: '0 20px 40px rgba(42, 24, 84, 0.15)',
  transition: { type: 'spring' as const, stiffness: 400, damping: 25 },
}

export const buttonHover = {
  y: -2,
  boxShadow: '0 8px 24px rgba(42, 24, 84, 0.2)',
}

export const correctPulse = {
  scale: [1, 1.05, 1],
  transition: { duration: 0.3 },
}

export const incorrectShake = {
  x: [0, -10, 10, -10, 10, 0],
  transition: { duration: 0.4 },
}

export const sidebarVariants: Variants = {
  closed: {
    x: '-100%',
    transition: { type: 'spring', stiffness: 400, damping: 40 },
  },
  open: {
    x: 0,
    transition: { type: 'spring', stiffness: 400, damping: 40 },
  },
}

export const accordionPanel: Variants = {
  closed: { height: 0, opacity: 0, overflow: 'hidden' },
  open: {
    height: 'auto',
    opacity: 1,
    overflow: 'hidden',
    transition: { duration: 0.3, ease: 'easeOut' },
  },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
}

/** Entrance animation — runs on mount (instant on nav replay remount) */
export const entrance = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
}

export const entranceTransition = (delay = 0) => ({
  duration: 0.45,
  delay,
  ease: [0.22, 1, 0.36, 1] as const,
})

/** For scroll-triggered elements outside nav replay */
export const inViewViewportTight = {
  once: false,
  amount: 0.35,
  margin: '-40px' as const,
}

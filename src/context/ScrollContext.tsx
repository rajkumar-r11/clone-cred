import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { flushSync } from 'react-dom'
import LocomotiveScroll from 'locomotive-scroll'
import type { lenisTargetScrollTo } from 'locomotive-scroll'

export type SectionKey = 'trust' | 'features' | 'design' | 'reviews' | 'security'

const HREF_TO_SECTION: Record<string, SectionKey> = {
  '#trust': 'trust',
  '#features': 'features',
  '#design': 'design',
  '#reviews': 'reviews',
  '#security': 'security',
}

const INITIAL_REPLAY: Record<SectionKey, number> = {
  trust: 0,
  features: 0,
  design: 0,
  reviews: 0,
  security: 0,
}

type ScrollContextValue = {
  scrollProgress: number
  scrollTo: (target: lenisTargetScrollTo, offset?: number) => void
  sectionReplay: Record<SectionKey, number>
}

const ScrollContext = createContext<ScrollContextValue | null>(null)

export function ScrollProvider({ children }: { children: ReactNode }) {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [sectionReplay, setSectionReplay] =
    useState<Record<SectionKey, number>>(INITIAL_REPLAY)
  const locomotiveRef = useRef<LocomotiveScroll | null>(null)

  const bumpSection = useCallback((href: string) => {
    const key = HREF_TO_SECTION[href]
    if (!key) return
    flushSync(() => {
      setSectionReplay((prev) => ({ ...prev, [key]: prev[key] + 1 }))
    })
  }, [])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (prefersReducedMotion) return

    let locomotive: LocomotiveScroll | null = null
    let resizeTimer: number | undefined

    try {
      locomotive = new LocomotiveScroll({
        lenisOptions: {
          duration: 1.2,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
        },
        scrollCallback: ({ progress }) => {
          setScrollProgress(progress)
        },
      })
      locomotiveRef.current = locomotive
      resizeTimer = window.setTimeout(() => locomotive?.resize(), 100)
    } catch (err) {
      console.warn('Locomotive Scroll failed to init; using native scroll.', err)
      return
    }

    const onResize = () => locomotive?.resize()
    window.addEventListener('resize', onResize)

    return () => {
      if (resizeTimer) window.clearTimeout(resizeTimer)
      window.removeEventListener('resize', onResize)
      locomotive?.destroy()
      locomotiveRef.current = null
    }
  }, [])

  const scrollTo = useCallback(
    (target: lenisTargetScrollTo, offset = -80) => {
      const href = typeof target === 'string' ? target : null

      // Replay animations immediately on nav click (don't wait for scroll end)
      if (href) bumpSection(href)

      if (locomotiveRef.current) {
        locomotiveRef.current.scrollTo(target, { offset })
        return
      }

      if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: 'smooth' })
        return
      }

      const el =
        typeof target === 'string'
          ? document.querySelector(target)
          : target
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    },
    [bumpSection],
  )

  return (
    <ScrollContext.Provider
      value={{ scrollProgress, scrollTo, sectionReplay }}
    >
      {children}
    </ScrollContext.Provider>
  )
}

export function useScroll() {
  const ctx = useContext(ScrollContext)
  if (!ctx) {
    throw new Error('useScroll must be used within ScrollProvider')
  }
  return ctx
}

export function useSectionReplay(section: SectionKey) {
  const { sectionReplay } = useScroll()
  return sectionReplay[section]
}

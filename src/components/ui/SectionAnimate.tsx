import type { ReactNode } from 'react'
import type { SectionKey } from '../../context/ScrollContext'
import { useSectionReplay } from '../../context/ScrollContext'

export function SectionAnimate({
  section,
  children,
}: {
  section: SectionKey
  children: ReactNode
}) {
  const replay = useSectionReplay(section)

  return <div key={replay}>{children}</div>
}

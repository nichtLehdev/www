'use client'

import { useCallback, useEffect, useState } from 'react'
import ChapterBar from './ChapterBar'
import HomeStage from './HomeStage'
import { CHAPTERS, type ChapterId } from '@/lib/chapters'

const isChapter = (value: string): value is ChapterId => CHAPTERS.some((c) => c.id === value)

/** The home page: the selected chapter sets the photograph and the details below it. */
export default function Chapters({
  sections,
  footer,
}: {
  sections: Record<ChapterId, React.ReactNode>
  footer: React.ReactNode
}) {
  const [selected, setSelected] = useState<ChapterId>('biking')

  // Set to scroll to a chapter's details; the effect runs once they are shown.
  const [scrollTarget, setScrollTarget] = useState<{ id: ChapterId; behavior: ScrollBehavior } | null>(null)

  useEffect(() => {
    if (!scrollTarget) return
    const { id, behavior } = scrollTarget
    // A moment later, so the router's own scroll on arrival does not undo it.
    const timer = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior }), 100)
    return () => clearTimeout(timer)
  }, [scrollTarget])

  const select = useCallback((id: ChapterId) => {
    setSelected(id)
    history.replaceState(history.state, '', `#${id}`)
  }, [])

  // A link such as /#software, or an old /software address, opens that chapter.
  useEffect(() => {
    const fromAddress = () => {
      const id = location.hash.slice(1)
      if (!isChapter(id)) return
      setSelected(id)
      setScrollTarget({ id, behavior: 'instant' })
    }
    fromAddress()
    window.addEventListener('hashchange', fromAddress)
    return () => window.removeEventListener('hashchange', fromAddress)
  }, [])

  return (
    <>
      <HomeStage selected={selected} onSelect={select} />
      <main>
        <ChapterBar
          selected={selected}
          onSelect={(id) => {
            select(id)
            setScrollTarget({ id, behavior: 'auto' })
          }}
        />
        {CHAPTERS.map(({ id }) => (
          <div key={id} hidden={id !== selected}>
            {sections[id]}
          </div>
        ))}
      </main>
      {footer}
    </>
  )
}

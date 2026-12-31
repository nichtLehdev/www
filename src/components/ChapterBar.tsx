import { CHAPTERS, type ChapterId } from '@/lib/chapters'

/** Stays at the top while reading and switches between the chapters. */
export default function ChapterBar({
  selected,
  onSelect,
}: {
  selected: ChapterId
  onSelect: (id: ChapterId) => void
}) {
  return (
    <nav aria-label="Sections" className="sticky top-0 z-20 bg-ground px-5 md:px-14">
      <ul className="flex justify-between border-b border-line md:grid md:grid-cols-4">
        {CHAPTERS.map(({ id, label }) => (
          <li key={id}>
            <button
              type="button"
              aria-pressed={selected === id}
              onClick={() => onSelect(id)}
              className="relative block w-full cursor-pointer py-3 text-left text-base font-semibold transition-colors hover:text-accent aria-pressed:text-accent md:text-xl"
            >
              {selected === id && <span aria-hidden className="absolute inset-x-0 -bottom-px h-1 bg-accent" />}
              {label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}

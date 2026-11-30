import { useState } from 'react'
import { films } from '../data/films'
import PosterCard from './PosterCard'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

type Filter = 'all' | 'feature' | 'series'

export default function Films({ onOpen }: { onOpen: (id: string) => void }) {
  const [filter, setFilter] = useState<Filter>('all')
  const list = films.filter((f) => filter === 'all' || f.kind === filter)
  const count = (k: Filter) => (k === 'all' ? films.length : films.filter((f) => f.kind === k).length)

  const tabs: { id: Filter; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'feature', label: 'Feature films' },
    { id: 'series', label: 'Series' },
  ]

  return (
    <section id="films" aria-labelledby="films-title" className="relative border-t border-gold/15 bg-[#0a0a0a] py-24 lg:py-32">
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-10">
        <SectionHeading
          id="films-title"
          title="Films & series"
          action={
            <div role="group" aria-label="Filter by type" className="flex flex-wrap gap-2">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={filter === t.id}
                  onClick={() => setFilter(t.id)}
                  className={`h-11 border px-5 font-sans text-sm transition-colors ${
                    filter === t.id
                      ? 'border-[#D9AE55] bg-[#D9AE55] text-ink'
                      : 'border-ivory/20 text-ivory/80 hover:border-gold hover:text-gold-light'
                  }`}
                >
                  {t.label} <span className={filter === t.id ? 'text-ink/60' : 'text-ash'}>{count(t.id)}</span>
                </button>
              ))}
            </div>
          }
        />

        <ul key={filter} className="grid grid-cols-2 gap-x-5 gap-y-14 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-8">
          {list.map((f, i) => (
            <li key={f.id}>
              <Reveal variant="scale" delay={(i % 4) * 80}>
                <PosterCard film={f} onOpen={onOpen} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
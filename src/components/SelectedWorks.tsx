import { selectedFeatures, selectedSeries } from '../data/films'
import PosterCard from './PosterCard'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function SelectedWorks({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <section id="works" aria-labelledby="works-title" className="relative bg-ink py-24 lg:py-32">
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-10">
        <SectionHeading
          id="works-title"
          title="Selected works"
          action={
            <a href="#films" className="group inline-flex items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[#E3B95F] transition-colors hover:text-gold-light">
              All films &amp; series
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          }
        />

        <Reveal as="h3" variant="left" className="mb-8 font-display text-2xl italic text-gold-light">Feature films</Reveal>
        <ul className="grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4 lg:gap-x-8">
          {selectedFeatures.map((f, i) => (
            <li key={f.id}>
              <Reveal delay={(i % 4) * 90}>
                <PosterCard film={f} onOpen={onOpen} caption="short" />
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal as="h3" variant="left" className="mb-8 mt-24 font-display text-2xl italic text-gold-light">Television series</Reveal>
        <ul className="grid gap-12 md:grid-cols-2 md:gap-10">
          {selectedSeries.map((f, i) => (
            <li key={f.id}>
              <Reveal delay={i * 120} className="grid grid-cols-[minmax(0,42%)_minmax(0,1fr)] items-center gap-6 sm:grid-cols-[220px_minmax(0,1fr)] sm:gap-8">
              <PosterCard film={f} onOpen={onOpen} caption="none" />
              <div>
                <h4 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] leading-tight text-ivory">{f.title}</h4>
                <p className="mt-2 font-sans text-sm text-ash">
                  {f.year} · {f.genre}
                </p>
                {f.network && <p className="mt-1 font-sans text-sm text-gold">{f.network}</p>}
                <p className="mt-4 font-display text-lg italic leading-snug text-ivory/70">{f.short}</p>
              </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
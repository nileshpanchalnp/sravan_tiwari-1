import { pressStats, whereToWatch } from '../data/content'
import { byId } from '../data/films'
import Laurel from './Laurel'
import SectionHeading from './SectionHeading'

export default function Press() {
  const hf = byId('holy-father')
  return (
    <section id="press" aria-labelledby="press-title" className="relative border-t border-gold/15 bg-[#0a0a0a] py-24 lg:py-32">
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-10">
        <SectionHeading id="press-title" title="Press & recognition" />

        {/* Award feature */}
        <div className="grid items-center gap-10 border border-gold/20 bg-[radial-gradient(ellipse_at_20%_0%,#17140f_0%,#0b0b0b_70%)] p-8 md:grid-cols-[1fr_220px] md:gap-14 md:p-12">
          <div className="flex items-center justify-center gap-5 sm:gap-8">
            <Laurel className="h-24 w-11 shrink-0 sm:h-32 sm:w-14" />
            <div className="text-center">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-gold">Award winner</p>
              <p className="my-3 font-display text-[clamp(2rem,4.5vw,3.2rem)] leading-none tracking-[0.06em] text-ivory">Best Director</p>
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold">Toronto Alternative Film Festival</p>
              <p className="mt-4 font-display text-xl italic text-ivory/75">
                {hf.title} ({hf.year}), alongside multiple international awards
              </p>
            </div>
            <Laurel flip className="h-24 w-11 shrink-0 sm:h-32 sm:w-14" />
          </div>
          <img src={hf.poster} alt={`${hf.title} poster`} loading="lazy" className="mx-auto hidden w-full max-w-[220px] ring-1 ring-gold/30 md:block" />
        </div>

        {/* Numbers */}
        <dl className="mt-14 grid grid-cols-2 gap-y-10 lg:grid-cols-4">
          {pressStats.map((s, i) => (
            <div key={s.label} className={`flex flex-col-reverse px-2 text-center lg:px-6 ${i > 0 ? 'lg:border-l lg:border-gold/20' : ''}`}>
              <dt className="order-2 mt-3 font-sans text-sm text-ash">{s.label}</dt>
              <dd className="gold-text font-display text-[clamp(2.8rem,6vw,4.5rem)] leading-none">{s.value}</dd>
            </div>
          ))}
        </dl>

        {/* Where to watch */}
        <div className="mt-20 lg:mt-24">
          <h3 className="font-display text-[clamp(1.8rem,3vw,2.4rem)] text-ivory">Where to watch</h3>
          <ul className="mt-8 border-t border-gold/25">
            {whereToWatch.map((w) => (
              <li key={w.film} className="flex flex-col gap-1 border-b border-gold/15 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                <span className="font-display text-2xl text-ivory">{w.film}</span>
                <span className="font-sans text-sm text-gold-light">{w.where}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md font-display text-xl italic text-ivory/75">Press, festival and screening inquiries are welcome.</p>
          <a
            href="#contact"
            className="inline-flex h-12 items-center border border-[#D9AE55] px-8 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[#E3B95F] transition-colors hover:bg-[#D9AE55] hover:text-ink"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  )
}

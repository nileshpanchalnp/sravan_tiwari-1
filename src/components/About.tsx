import { useEffect, useRef, useState } from 'react'
import { about, aboutFacts, profiles } from '../data/content'
import { byId } from '../data/films'
import { TitleCard } from './PosterCard'
import ProfileLink from './ProfileLink'
import Reveal from './Reveal'

const FADE = 'linear-gradient(to bottom, #000 0%, #000 62%, transparent 96%)'
const linkCls = 'inline-flex items-center gap-2 border border-gold/30 px-4 py-2 font-sans text-sm text-ivory transition-colors hover:border-gold hover:text-gold-light'

export default function About({ onOpen }: { onOpen?: (id: string) => void }) {
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-clip border-t border-gold/15 bg-ink py-20 lg:py-28">
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-10">
        {/* Intro row — portrait and introduction are the same height, so the section reads as one balanced block */}
        <div className="grid items-stretch gap-10 lg:grid-cols-[minmax(0,400px)_1fr] lg:gap-16">
          <Reveal variant="left" className="relative mx-auto aspect-[4/5] w-full max-w-[400px] overflow-hidden bg-[radial-gradient(ellipse_at_60%_25%,#151515_0%,#050505_75%)] ring-1 ring-gold/15 lg:mx-0 lg:aspect-auto lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -top-10 left-[14%] h-[120%] w-[18%] origin-top -rotate-[27deg] blur-[14px]"
              style={{ background: 'linear-gradient(to bottom, rgba(240,232,218,0.30), rgba(220,210,192,0.12) 55%, transparent 90%)' }}
            />
            <div className="absolute inset-0" style={{ WebkitMaskImage: FADE, maskImage: FADE }}>
              <img
                src="/images/shravan-tiwari-lit.webp"
                alt="Portrait of filmmaker Shravan Tiwari"
                loading="lazy"
                className="absolute left-[8%] top-[4%] w-[88%] max-w-none"
              />
            </div>
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_55%_30%,transparent_40%,rgba(0,0,0,0.75)_100%)]" />
          </Reveal>

          <div className="flex flex-col justify-center">
            <Reveal as="p" delay={100} className="font-sans text-sm text-gold">{about.roles}</Reveal>
            <Reveal as="h2" id="about-title" delay={180} className="mt-3 font-display text-[clamp(2.4rem,5vw,4rem)] font-normal leading-[1.02] tracking-tight text-ivory">
              {about.title}
            </Reveal>
            <Reveal as="span" variant="rule" delay={400} className="mt-5 block h-px w-16 bg-gradient-to-r from-gold to-transparent" />

            <Reveal as="p" delay={300} className="mt-8 max-w-[56ch] font-display text-[clamp(1.3rem,2vw,1.6rem)] leading-[1.5] text-ivory/90">{about.lead}</Reveal>

            <dl className="mt-9 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-gold/20 pt-7">
              {aboutFacts.map((f, i) => (
                <Reveal key={f.label} delay={(i % 2) * 90 + Math.floor(i / 2) * 90}>
                  <dt className="font-sans text-xs uppercase tracking-[0.18em] text-ash">{f.label}</dt>
                  <dd className="mt-1.5 font-display text-xl leading-snug text-gold-light">{f.value}</dd>
                </Reveal>
              ))}
            </dl>

            <Reveal as="h3" className="mt-9 font-display text-2xl text-gold-light">Verified Profiles</Reveal>
            <ul className="mt-4 flex flex-wrap gap-3">
              <li>
                <ProfileLink href={profiles.wikipedia.href} className={linkCls}>Wikipedia — Shravan Tiwari <span aria-hidden="true">↗</span></ProfileLink>
              </li>
              <li>
                <ProfileLink href={profiles.imdb.href} className={linkCls}>IMDb — Shravan Tiwari <span aria-hidden="true">↗</span></ProfileLink>
              </li>
            </ul>
          </div>
        </div>

        <Story onOpen={onOpen} />
      </div>
    </section>
  )
}

/* ───────────────────────── The Story — a scroll-driven "film reel" ───────────────────────── */

/** Words picked out in gold so each chapter can be skimmed before it is read. */
const HIGHLIGHTS: string[][] = [
  ['restrained, on-location storytelling', 'hands-on creative control', 'cinematographer'],
  ['The Advocate', 'The Last Don', '706', 'Kamathipura / The Tattoo Murders', 'Aazam', 'Murshid'],
  ['SRHP Films', 'Holy Ghost', 'Holy Father', 'Eric Roberts', 'Best Director', 'Grace', 'Sundown Town'],
]

/** The films each chapter talks about — shown as posters so the text doesn't have to carry everything. */
const CHAPTER_FILMS: string[][] = [
  [],
  ['the-advocate', 'the-last-don', '706', 'kamathipura', 'aazam', 'murshid'],
  ['holy-ghost', 'holy-father', 'grace', 'sundown-town'],
]

const PIPELINE = ['Script', 'Direct', 'Shoot', 'Final Cut']

function Highlighted({ text, terms }: { text: string; terms: string[] }) {
  const esc = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const parts = text.split(new RegExp(`(${esc.join('|')})`))
  return (
    <>
      {parts.map((part, i) =>
        terms.includes(part) ? <span key={i} className="text-gold-light">{part}</span> : part,
      )}
    </>
  )
}

const pad = (n: number) => String(n).padStart(2, '0')

/** Camera viewfinder for chapter 01 (The Craft): script → direct → shoot → final cut. */
function Viewfinder({ on }: { on: boolean }) {
  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-[520px] bg-[radial-gradient(ellipse_at_50%_40%,#1a160f_0%,#080808_75%)] ring-1 ring-gold/20">
      {/* rule-of-thirds */}
      <span aria-hidden="true" className="absolute inset-y-0 left-1/3 w-px bg-gold/10" />
      <span aria-hidden="true" className="absolute inset-y-0 left-2/3 w-px bg-gold/10" />
      <span aria-hidden="true" className="absolute inset-x-0 top-1/3 h-px bg-gold/10" />
      <span aria-hidden="true" className="absolute inset-x-0 top-2/3 h-px bg-gold/10" />
      {/* corner brackets */}
      {['left-4 top-4 border-l border-t', 'right-4 top-4 border-r border-t', 'bottom-4 left-4 border-b border-l', 'bottom-4 right-4 border-b border-r'].map((c) => (
        <span key={c} aria-hidden="true" className={`absolute h-7 w-7 border-gold/70 ${c}`} />
      ))}
      {/* focus reticle */}
      <span aria-hidden="true" className={`absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 border border-gold/60 transition-all duration-1000 ${on ? 'scale-100 opacity-100' : 'scale-150 opacity-0'}`} />
      <span aria-hidden="true" className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />
      <span className="absolute left-8 top-7 flex items-center gap-2 font-sans text-[11px] tracking-[0.25em] text-ivory/80">
        <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" /> REC
      </span>
      <ol className="absolute inset-x-8 bottom-8 flex items-end justify-between">
        {PIPELINE.map((step, i) => (
          <li
            key={step}
            className="flex flex-col items-center gap-2 transition-all duration-700"
            style={{ transitionDelay: `${300 + i * 140}ms`, opacity: on ? 1 : 0, transform: on ? 'none' : 'translateY(10px)' }}
          >
            <span className="font-display text-2xl leading-none text-gold/70">{pad(i + 1)}</span>
            <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-ivory/70 sm:text-[11px]">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

/** Poster wall for chapters 02 / 03 — staggered columns, each poster opens the film dialog. */
function PosterWall({ ids, on, onOpen }: { ids: string[]; on: boolean; onOpen?: (id: string) => void }) {
  const three = ids.length > 4
  return (
    <ul className={`mx-auto grid w-full gap-3 sm:gap-4 ${three ? 'max-w-[540px] grid-cols-3' : 'max-w-[400px] grid-cols-2'}`}>
      {ids.map((id, i) => {
        const film = byId(id)
        const offset = three ? (i % 3 === 1 ? 'lg:translate-y-8' : '') : i % 2 === 1 ? 'lg:translate-y-10' : ''
        return (
          <li key={id} className={offset}>
            <button
              type="button"
              onClick={() => onOpen?.(id)}
              aria-label={`${film.title} (${film.year}) — view details`}
              className="group block w-full text-left transition-all duration-700 ease-out focus-visible:outline-none"
              style={{ transitionDelay: `${on ? 250 + i * 110 : 0}ms`, opacity: on ? 1 : 0, transform: on ? 'none' : 'translateY(36px) scale(0.94)' }}
            >
              <span className="relative block aspect-[3/4] overflow-hidden bg-[#101010] shadow-[0_22px_40px_-20px_rgba(0,0,0,0.95)] ring-1 ring-white/10 transition duration-500 group-hover:-translate-y-1.5 group-hover:ring-gold/70 group-focus-visible:ring-2 group-focus-visible:ring-gold">
                {film.poster ? (
                  <img src={film.poster} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                ) : (
                  <TitleCard film={film} />
                )}
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                {film.poster && <span className="absolute inset-x-2 bottom-1.5 font-display text-sm text-gold-light/90">{film.year}</span>}
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}

function ChapterText({ i, on, tight }: { i: number; on: boolean; tight?: boolean }) {
  const s = about.sections[i]
  const rise = (d: number) => ({ transitionDelay: `${on ? d : 0}ms`, opacity: on ? 1 : 0, transform: on ? 'none' : 'translateY(24px)' })
  return (
    <div>
      <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold transition-all duration-700" style={rise(0)}>
        Chapter {pad(i + 1)}
      </p>
      <h3 className="mt-4 max-w-[20ch] font-display text-[clamp(2rem,3.4vw,3.2rem)] leading-[1.05] text-ivory transition-all duration-700" style={rise(100)}>
        {s.title}
      </h3>
      <span aria-hidden="true" className="mt-5 block h-px w-14 bg-gradient-to-r from-gold to-transparent transition-all duration-700" style={rise(180)} />
      <p
        className={`mt-6 max-w-[56ch] font-display leading-[1.65] text-ivory/75 transition-all duration-700 ${tight ? 'text-[1.15rem]' : 'text-[clamp(1.1rem,1.35vw,1.3rem)]'}`}
        style={rise(260)}
      >
        <Highlighted text={s.body} terms={HIGHLIGHTS[i]} />
      </p>
    </div>
  )
}

function ChapterVisual({ i, on, onOpen }: { i: number; on: boolean; onOpen?: (id: string) => void }) {
  return CHAPTER_FILMS[i].length ? <PosterWall ids={CHAPTER_FILMS[i]} on={on} onOpen={onOpen} /> : <Viewfinder on={on} />
}

function Story({ onOpen }: { onOpen?: (id: string) => void }) {
  const wrap = useRef<HTMLDivElement>(null)
  const [p, setP] = useState(0) // 0 → 1 through the pinned stage
  const n = about.sections.length
  const active = Math.min(n - 1, Math.floor(p * n))

  useEffect(() => {
    let raf = 0
    const calc = () => {
      raf = 0
      const el = wrap.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const scrollable = r.height - window.innerHeight
      setP(scrollable > 0 ? Math.min(0.999, Math.max(0, -r.top / scrollable)) : 0)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(calc) }
    calc()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf) }
  }, [])

  const jump = (i: number) => {
    const el = wrap.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const scrollable = el.offsetHeight - window.innerHeight
    window.scrollTo({ top: top + scrollable * ((i + 0.5) / n), behavior: 'smooth' })
  }

  return (
    <div className="mt-16 lg:mt-24">
      {/* ── Desktop: pinned cinema screen, chapters change as you scroll ── */}
      <div ref={wrap} className="relative hidden lg:block" style={{ height: `${n * 85 + 25}vh` }}>
        <div className="sticky top-[4.5rem] flex h-[calc(100vh-4.5rem)] items-center">
          <div className="relative h-full max-h-[780px] w-full overflow-hidden border border-gold/15 bg-[radial-gradient(ellipse_at_70%_40%,#14110b_0%,#060606_70%)]">
            {/* letterbox bars */}
            <span aria-hidden="true" className="absolute inset-x-0 top-0 z-10 h-10 bg-black" />
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 z-10 h-10 bg-black" />
            <div className="absolute inset-x-0 top-0 z-20 flex h-10 items-center justify-between px-8 font-sans text-[11px] uppercase tracking-[0.3em] text-gold">
              <span>The Story</span>
              <span className="text-ash">Scene {pad(active + 1)} / {pad(n)}</span>
            </div>
            <div className="absolute inset-x-0 bottom-0 z-20 flex h-10 items-center justify-between px-8 font-sans text-[11px] uppercase tracking-[0.3em] text-ash">
              <span>Scroll to advance</span>
              <span className="tabular-nums text-gold-light">00:{pad(Math.round(p * 59))}</span>
            </div>

            {/* ghost numeral */}
            {about.sections.map((_, i) => (
              <span
                key={i}
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -left-4 select-none font-display text-[26rem] font-light leading-none transition-opacity duration-1000"
                style={{ opacity: i === active ? 1 : 0, color: 'transparent', WebkitTextStroke: '1px rgba(201,164,92,0.14)' }}
              >
                {pad(i + 1)}
              </span>
            ))}

            {/* film-strip progress rail */}
            <div className="absolute inset-y-10 left-0 z-20 flex w-16 flex-col items-center justify-center gap-8 border-r border-gold/10 bg-black/40">
              <span aria-hidden="true" className="absolute inset-y-6 left-1/2 w-px -translate-x-1/2 bg-gold/15" />
              <span aria-hidden="true" className="absolute left-1/2 top-6 w-px -translate-x-1/2 bg-gold" style={{ height: `calc((100% - 3rem) * ${p})` }} />
              {about.sections.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => jump(i)}
                  aria-label={`Go to chapter ${i + 1}: ${s.title}`}
                  aria-current={i === active}
                  className={`relative z-10 flex h-10 w-10 items-center justify-center bg-ink font-display text-lg transition-colors ${i === active ? 'text-gold ring-1 ring-gold' : 'text-ash ring-1 ring-gold/20 hover:text-gold-light'}`}
                >
                  {pad(i + 1)}
                </button>
              ))}
            </div>

            {/* chapters stacked in one cell — the active one fades in */}
            <div className="absolute inset-y-10 left-16 right-0 grid">
              {about.sections.map((_, i) => {
                const on = i === active
                return (
                  <div
                    key={i}
                    aria-hidden={!on}
                    className={`col-start-1 row-start-1 grid grid-cols-[minmax(0,1fr)_minmax(0,540px)] items-center gap-10 px-12 transition-opacity duration-700 xl:px-16 ${on ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
                  >
                    <ChapterText i={i} on={on} />
                    <div className="py-6"><ChapterVisual i={i} on={on} onOpen={onOpen} /></div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ── Mobile / tablet: simple stacked chapters ── */}
      <div className="space-y-16 lg:hidden">
        {about.sections.map((s, i) => (
          <Reveal key={s.title} as="article" className="relative border-t border-gold/20 pt-8">
            <span aria-hidden="true" className="pointer-events-none absolute right-0 top-2 select-none font-display text-8xl font-light leading-none" style={{ color: 'transparent', WebkitTextStroke: '1px rgba(201,164,92,0.22)' }}>
              {pad(i + 1)}
            </span>
            <ChapterText i={i} on tight />
            <div className="mt-8"><ChapterVisual i={i} on onOpen={onOpen} /></div>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
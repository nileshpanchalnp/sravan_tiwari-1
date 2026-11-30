import { useId, type CSSProperties } from 'react'
import { award, knownFor, profiles, type KnownForItem } from '../data/content'
import Laurel from './Laurel'

const toneClass: Record<KnownForItem['tone'], string> = {
  gold: 'gold-text',
  goldFlat: 'gold-text',
  silver: 'silver-text',
}

function Wordmark({ item }: { item: KnownForItem }) {
  const multi = item.lines.length > 1
  return (
    <div
      aria-label={item.title}
      className={`text-center font-title font-semibold uppercase drop-shadow-[0_2px_14px_rgba(201,164,92,0.22)] transition-transform duration-500 ease-out hover:-translate-y-[calc(2*var(--u))] ${toneClass[item.tone]} ${
        multi ? 'leading-[0.95]' : 'leading-none tracking-[0.07em]'
      }`}
    >
      {item.lines.map((line, i) => (
        <span
          key={line}
          className={`block ${
            multi
              ? i === 0
                ? 'text-[length:calc(36*var(--u))]'
                : 'text-[length:calc(46*var(--u))]'
              : item.title === 'Murshid'
                ? 'text-[length:calc(42*var(--u))]'
                : 'text-[length:calc(46*var(--u))] tracking-[0.1em]'
          }`}
        >
          {line}
        </span>
      ))}
      {item.title === 'Murshid' && (
        <span className="mx-auto mt-[calc(4*var(--u))] block h-[calc(3*var(--u))] w-[85%] rounded-full bg-gradient-to-r from-transparent via-gold to-transparent" />
      )}
    </div>
  )
}

export function WikiGlobe({ className = '' }: { className?: string }) {
  const rows = [
    ['Ω', 'Я', 'ß', 'あ'],
    ['W', 'ж', 'ñ', '維'],
    ['A', 'ä', 'ק', 'ع'],
    ['ß', 'ө', 'ζ', 'ñ'],
  ]
  const uid = useId().replace(/:/g, '')
  const wg = `wg-${uid}`
  const wc = `wc-${uid}`
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={wg} cx="36%" cy="28%" r="85%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#CFCFCF" />
          <stop offset="100%" stopColor="#8E8E8E" />
        </radialGradient>
        <clipPath id={wc}><circle cx="32" cy="32" r="30.5" /></clipPath>
      </defs>
      <circle cx="32" cy="32" r="31" fill={`url(#${wg})`} />
      <g clipPath={`url(#${wc})`} fill="#3b3b3b" fontFamily="serif" textAnchor="middle">
        {rows.map((row, r) =>
          row.map((g, c) => (
            <text key={`${r}${c}`} x={10 + c * 15 + (r % 2) * 4} y={16 + r * 15} fontSize={r === 1 && c === 1 ? 15 : 11} opacity={0.82}>
              {g}
            </text>
          )),
        )}
      </g>
      <circle cx="32" cy="32" r="30.5" fill="none" stroke="#7a7a7a" strokeWidth="0.8" />
    </svg>
  )
}

function AwardBlock() {
  return (
    <div className="flex items-center justify-center gap-[calc(20*var(--u))]">
      <Laurel className="h-[calc(100*var(--u))] w-[calc(46*var(--u))] shrink-0" />
      <div className="text-center font-sans uppercase text-gold">
        <p className="text-[length:calc(12.5*var(--u))] font-semibold tracking-[0.32em]">{award.label}</p>
        <p className="my-[calc(6*var(--u))] whitespace-nowrap font-display text-[length:calc(33*var(--u))] font-medium leading-none tracking-[0.12em] text-ivory">
          {award.title}
        </p>
        <p className="whitespace-nowrap text-[length:calc(11.5*var(--u))] font-semibold tracking-[0.18em]">{award.festival}</p>
      </div>
      <Laurel flip className="h-[calc(100*var(--u))] w-[calc(46*var(--u))] shrink-0" />
    </div>
  )
}

function WikiLink() {
  return (
    <a href={profiles.wikipedia.href} className="group flex items-center gap-[calc(20*var(--u))]" aria-label="Wikipedia profile">
      <WikiGlobe className="h-[calc(62*var(--u))] w-[calc(62*var(--u))] shrink-0 transition-transform duration-500 group-hover:rotate-12" />
      <span>
        <span className="block font-display text-[length:calc(23*var(--u))] font-medium uppercase leading-none tracking-[0.02em] text-ivory">
          <span className="text-[length:calc(32*var(--u))]">W</span>ikipedi<span className="text-[length:calc(32*var(--u))]">A</span>
        </span>
        <span className="mt-[calc(8*var(--u))] block font-sans text-[length:calc(11.5*var(--u))] font-semibold uppercase tracking-[0.26em] text-gold transition-colors group-hover:text-gold-light">
          {profiles.wikipedia.sub}
        </span>
      </span>
    </a>
  )
}

function ImdbLink() {
  return (
    <a href={profiles.imdb.href} className="group flex items-center gap-[calc(20*var(--u))]" aria-label="IMDb profile">
      <span className="rounded-[calc(8*var(--u))] bg-gradient-to-b from-[#F3CE6A] to-[#C99A2E] px-[calc(12*var(--u))] py-[calc(6*var(--u))] font-sans text-[length:calc(30*var(--u))] font-black leading-none tracking-tighter text-ink transition-transform duration-500 group-hover:scale-105">
        IMDb
      </span>
      <span className="whitespace-nowrap font-sans text-[length:calc(11.5*var(--u))] font-semibold uppercase leading-[1.8] tracking-[0.22em] text-gold transition-colors group-hover:text-gold-light">
        Film Credits<br />&amp; Profile
      </span>
    </a>
  )
}

const Divider = ({ className = '' }: { className?: string }) => (
  <span className={`w-px bg-gradient-to-b from-transparent via-[#C9A45C]/80 to-transparent ${className}`} />
)

function Heading() {
  return (
    <div className="flex items-center gap-[calc(36*var(--u))]">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C9A45C]" />
      <span className="font-title text-[length:calc(19*var(--u))] font-bold uppercase tracking-[0.42em] text-[#D9AE55]">
        Known For
      </span>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C9A45C]" />
    </div>
  )
}

export default function KnownFor() {
  return (
    <>
      {/* Desktop — absolute layout matching the 1600x900 reference */}
      <div style={{ '--d': '1000ms' } as CSSProperties} className="hero-rise absolute inset-x-0 top-[calc(577*var(--u))] z-20 hidden h-[calc(323*var(--u))] lg:block">
        <div className="absolute inset-x-[calc(70*var(--u))] top-0 h-[calc(24*var(--u))]">
          <Heading />
        </div>

        <ul className="absolute left-[calc(158*var(--u))] top-[calc(26*var(--u))] grid h-[calc(100*var(--u))] w-[calc(1312*var(--u))] grid-cols-4">
          {knownFor.map((item, i) => (
            <li key={item.title} className="relative flex items-center justify-center">
              {i > 0 && <Divider className="absolute left-0 top-1/2 h-[calc(66*var(--u))] -translate-y-1/2" />}
              <Wordmark item={item} />
            </li>
          ))}
        </ul>

        <span className="absolute inset-x-[calc(70*var(--u))] top-[calc(140*var(--u))] h-px bg-gradient-to-r from-transparent via-[#C9A45C]/80 to-transparent" />

        <div className="absolute left-[calc(437*var(--u))] top-[calc(220*var(--u))] -translate-x-1/2 -translate-y-1/2">
          <AwardBlock />
        </div>
        <Divider className="absolute left-[calc(743*var(--u))] top-[calc(200*var(--u))] h-[calc(116*var(--u))] -translate-y-1/2" />
        <div className="absolute left-[calc(840*var(--u))] top-[calc(220*var(--u))] flex -translate-y-1/2 items-center gap-[calc(60*var(--u))]">
          <WikiLink />
          <Divider className="h-[calc(62*var(--u))]" />
          <ImdbLink />
        </div>
      </div>

      {/* Mobile / tablet — stacked */}
      <div style={{ '--d': '1000ms' } as CSSProperties} className="hero-rise relative z-20 space-y-8 px-5 pb-10 pt-6 lg:hidden">
        <Heading />
        <ul className="grid grid-cols-2 gap-y-7">
          {knownFor.map((item) => (
            <li key={item.title} className="flex items-center justify-center">
              <Wordmark item={item} />
            </li>
          ))}
        </ul>
        <div className="h-px bg-gradient-to-r from-transparent via-[#C9A45C]/80 to-transparent" />
        <AwardBlock />
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          <WikiLink />
          <ImdbLink />
        </div>
      </div>
    </>
  )
}
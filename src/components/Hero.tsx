import { hero } from '../data/content'
import type { CSSProperties } from 'react'
import KnownFor from './KnownFor'
import LightBeam from './LightBeam'

// Body fades into the Known For strip.
const BOTTOM_FADE = 'linear-gradient(to bottom, #000 0%, #000 40%, rgba(0,0,0,0.55) 47%, transparent 54%)'

// Staggered load-in: each block rises in after the one before it.
const rise = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_56%_20%,#101010_0%,#070707_50%,#020202_100%)] lg:flex lg:h-screen lg:items-center lg:justify-center"
    >
      <div className="relative flex min-h-screen flex-col pt-20 lg:block lg:h-[calc(900*var(--u))] lg:min-h-0 lg:w-[calc(1600*var(--u))] lg:shrink-0 lg:pt-0">
        {/* Atmosphere: cinematic window-light shaft, head bloom, vignette, grain */}
        <div className="hero-fade-slow hidden lg:block">
          <LightBeam />
        </div>
        {/* Mobile glow */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[70vh] bg-[radial-gradient(ellipse_at_55%_30%,rgba(190,186,178,0.10)_0%,transparent_60%)] lg:hidden" />

        {/* Portrait — relit asset (882x1488). Head centre lands at ~x1045,y190 of the 1600x900 grid. */}
        <div
          className="hero-fade relative z-10 mx-auto -mb-[28%] aspect-[882/1488] w-[78%] max-w-[420px] lg:absolute lg:left-[calc(784*var(--u))] lg:top-[calc(50*var(--u))] lg:mx-0 lg:mb-0 lg:w-[calc(594*var(--u))] lg:max-w-none"
          style={{ WebkitMaskImage: BOTTOM_FADE, maskImage: BOTTOM_FADE }}
        >
          <img src={hero.portrait} alt={hero.portraitAlt} className="h-full w-full object-contain" {...{ fetchpriority: 'high' }} />
        </div>

        {/* Copy */}
        <div className="relative z-20 px-6 pt-6 lg:contents">
          <p style={rise(150)} className="hero-rise font-display text-[length:calc(17*var(--u))] font-semibold uppercase tracking-[0.32em] text-ivory lg:absolute lg:left-[calc(156*var(--u))] lg:top-[calc(153*var(--u))]">
            {hero.eyebrow}
          </p>

          <h1 style={rise(300)} className="hero-rise mt-[calc(10*var(--u))] font-display text-[length:calc(92*var(--u))] font-normal uppercase leading-[0.84] tracking-[0.055em] text-[#F3EAD9] lg:absolute lg:left-[calc(154*var(--u))] lg:top-[calc(180*var(--u))] lg:mt-0">
            {hero.nameLines.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </h1>

          <p style={rise(500)} className="hero-rise mt-[calc(26*var(--u))] flex items-center gap-[calc(28*var(--u))] font-display text-[length:calc(19*var(--u))] font-semibold uppercase tracking-[0.3em] text-[#DDB15A] lg:absolute lg:left-[calc(165*var(--u))] lg:top-[calc(356*var(--u))] lg:mt-0">
            {hero.roles.map((role, i) => (
              <span key={role} className="flex items-center gap-[calc(28*var(--u))]">
                {role}
                {i < hero.roles.length - 1 && <span className="text-[length:calc(10*var(--u))]">●</span>}
              </span>
            ))}
          </p>

          <p style={rise(650)} className="hero-rise mt-[calc(24*var(--u))] max-w-[calc(520*var(--u))] font-display text-[length:calc(27*var(--u))] italic leading-[1.28] text-[#EDE3D0] lg:absolute lg:left-[calc(165*var(--u))] lg:top-[calc(398*var(--u))] lg:mt-0">
            {hero.tagline}
          </p>

          <div style={rise(800)} className="hero-rise mt-[calc(30*var(--u))] flex flex-wrap gap-[calc(16*var(--u))] lg:absolute lg:left-[calc(165*var(--u))] lg:top-[calc(522*var(--u))] lg:mt-0">
            <a
              href={hero.secondaryCta.href}
              className="group flex h-[calc(44*var(--u))] min-w-[calc(220*var(--u))] items-center justify-center gap-[calc(14*var(--u))] border border-[#D9AE55] px-[calc(30*var(--u))] font-sans text-[length:calc(14*var(--u))] font-semibold uppercase tracking-[0.24em] text-[#E3B95F] transition-colors duration-300 hover:bg-[#D9AE55] hover:text-ink lg:w-[calc(328*var(--u))]"
            >
              {hero.secondaryCta.label}
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
            <a
              href={hero.primaryCta.href}
              className="flex h-[calc(44*var(--u))] min-w-[calc(180*var(--u))] items-center justify-center gap-[calc(12*var(--u))] border border-ivory/25 px-[calc(30*var(--u))] font-sans text-[length:calc(14*var(--u))] font-semibold uppercase tracking-[0.24em] text-ivory transition-colors duration-300 hover:border-[#D9AE55] hover:text-[#E3B95F] lg:w-[calc(236*var(--u))]"
            >
              <span className="text-[length:calc(10*var(--u))]">▶</span>
              {hero.primaryCta.label}
            </a>
          </div>
        </div>

        <KnownFor />
      </div>
    </section>
  )
}
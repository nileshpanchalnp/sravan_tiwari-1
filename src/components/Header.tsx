import { useEffect, useState } from 'react'
import { brand, nav } from '../data/content'

export default function Header() {
  const [active, setActive] = useState('#home')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the nav item for the section currently in view ("works" belongs to Home)
  useEffect(() => {
    const els = ['home', 'works', 'about', 'films']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id === 'works' ? 'home' : e.target.id}`)),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const go = (href: string) => {
    setActive(href)
    setOpen(false)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled || open ? 'border-b border-gold/15 bg-ink/85 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 items-center justify-between px-5 lg:h-[calc(72*var(--u))] lg:w-[calc(1600*var(--u))] lg:pl-[calc(103*var(--u))] lg:pr-[calc(87*var(--u))]">
        {/* Brand */}
        <a href="#home" onClick={() => go('#home')} className="flex items-center" aria-label={brand.name}>
          <span className="gold-text font-display text-[length:calc(60*var(--u))] font-medium leading-none tracking-[-0.06em]">
            {brand.monogram}
          </span>
          <span className="mx-[calc(38*var(--u))] hidden h-[calc(46*var(--u))] w-px bg-gold/60 sm:block" />
          <span className="ml-3 font-display text-[length:calc(25*var(--u))] font-medium uppercase tracking-[0.34em] text-ivory sm:ml-0">
            {brand.name}
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-[calc(49*var(--u))] md:flex" aria-label="Primary">
          {nav.map((item) => {
            const isActive = active === item.href
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => go(item.href)}
                className={`relative flex h-[calc(44*var(--u))] items-center font-display text-[length:calc(17*var(--u))] font-semibold uppercase tracking-[0.06em] transition-colors duration-300 hover:text-gold-light ${
                  isActive ? 'text-[#DDB15A]' : 'text-ivory'
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-0 h-[1.5px] bg-[#DDB15A] transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0'
                  }`}
                />
              </a>
            )
          })}
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`h-px w-6 bg-gold transition-transform duration-300 ${open ? 'translate-y-[7px] rotate-45' : ''}`} />
          <span className={`h-px w-6 bg-gold transition-opacity duration-300 ${open ? 'opacity-0' : ''}`} />
          <span className={`h-px w-6 bg-gold transition-transform duration-300 ${open ? '-translate-y-[7px] -rotate-45' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <nav className={`overflow-hidden transition-[max-height] duration-500 md:hidden ${open ? 'max-h-96' : 'max-h-0'}`} aria-label="Mobile">
        <ul className="flex flex-col gap-1 px-5 pb-6">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => go(item.href)}
                className={`block border-b border-gold/10 py-3 font-display text-sm font-semibold uppercase tracking-[0.2em] ${
                  active === item.href ? 'text-gold' : 'text-ivory'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
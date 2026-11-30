import { brand, footer, nav, profiles } from '../data/content'
import ProfileLink from './ProfileLink'
import Reveal from './Reveal'

export default function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-[#050505] py-14">
      <Reveal variant="fade" className="mx-auto flex w-full max-w-[1200px] flex-col gap-10 px-6 md:px-10 lg:flex-row lg:items-center lg:justify-between">
        <a href="#home" className="flex items-center gap-5" aria-label={`${brand.name} — back to top`}>
          <span className="gold-text font-display text-5xl font-medium leading-none tracking-[-0.06em]">{brand.monogram}</span>
          <span className="h-10 w-px bg-gold/50" />
          <span className="font-display text-lg uppercase tracking-[0.3em] text-ivory">{brand.name}</span>
        </a>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 font-display text-base font-semibold uppercase tracking-[0.08em] text-ivory/80">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition-colors hover:text-gold-light">{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="font-sans text-sm text-ash lg:text-right">
          <p className="flex gap-4 lg:justify-end">
            <ProfileLink href={profiles.wikipedia.href} className="text-ivory/80 transition-colors hover:text-gold-light">Wikipedia</ProfileLink>
            <span aria-hidden="true" className="text-gold/50">|</span>
            <ProfileLink href={profiles.imdb.href} className="text-ivory/80 transition-colors hover:text-gold-light">IMDb</ProfileLink>
          </p>
          <p className="mt-3">{footer.copyright}</p>
        </div>
      </Reveal>
    </footer>
  )
}
import type { Film } from '../data/films'

export function TitleCard({ film }: { film: Film }) {
  return (
    <div className="relative flex h-full flex-col items-center justify-center gap-4 bg-[radial-gradient(ellipse_at_50%_30%,#241f16_0%,#0b0b0b_74%)] p-6 text-center">
      <span className="pointer-events-none absolute inset-3 border border-gold/25" />
      <span className="pointer-events-none absolute inset-[18px] border border-gold/10" />
      <span className="h-px w-10 bg-gold/60" />
      <span className="gold-text font-title text-[clamp(1.1rem,2.2vw,1.6rem)] font-semibold uppercase leading-tight tracking-[0.12em]">
        {film.title}
      </span>
      <span className="font-display text-lg italic text-ivory/70">{film.year}</span>
      <span className="h-px w-10 bg-gold/60" />
    </div>
  )
}

interface Props { film: Film; onOpen: (id: string) => void; caption?: 'meta' | 'short' | 'none' }

/** Poster tile. Opens the film detail dialog. Shows a designed title card when no poster exists. */
export default function PosterCard({ film, onOpen, caption = 'meta' }: Props) {
  return (
    <button
      type="button"
      onClick={() => onOpen(film.id)}
      aria-label={`${film.title} (${film.year}) — view details`}
      className="group block w-full text-left focus-visible:outline-none"
    >
      <span className="relative block aspect-[3/4] overflow-hidden bg-[#101010] shadow-[0_18px_40px_-22px_rgba(0,0,0,0.9)] ring-1 ring-white/10 transition duration-500 ease-out group-hover:-translate-y-1.5 group-hover:shadow-[0_28px_50px_-20px_rgba(201,164,92,0.28)] group-hover:ring-gold/70 group-focus-visible:-translate-y-1.5 group-focus-visible:ring-2 group-focus-visible:ring-gold">
        {film.poster ? (
          <img
            src={film.poster}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
        ) : (
          <TitleCard film={film} />
        )}

        {/* depth: permanent soft shade at the base + a light sweep on hover */}
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent" />
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.14] to-transparent transition-transform duration-[900ms] ease-out group-hover:translate-x-full" />

        {film.badge && (
          <span className="absolute left-0 top-4 border-y border-r border-gold/40 bg-ink/85 px-3 py-1.5 font-sans text-[10.5px] font-semibold uppercase tracking-[0.14em] text-gold-light backdrop-blur-sm">
            {film.badge}
          </span>
        )}
        {film.kind === 'series' && (
          <span className="absolute right-3 top-3 rounded-full border border-gold/50 bg-ink/80 px-2.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-light backdrop-blur-sm">
            Series
          </span>
        )}

        {/* Hover / focus: soft shade + clear call to action */}
        <span className="absolute inset-x-0 bottom-0 flex translate-y-3 items-center justify-between bg-gradient-to-t from-black/95 via-black/70 to-transparent px-4 pb-4 pt-16 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          View details
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </span>
      </span>

      {caption !== 'none' && (
        <span className="mt-5 block">
          <span className="block font-display text-[1.65rem] leading-tight text-ivory transition-colors duration-300 group-hover:text-gold-light">
            {film.title}
          </span>
          <span className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-sans text-[13px] text-ash">
            <span className="font-semibold tracking-wide text-gold">{film.year}</span>
            <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-gold/50" />
            <span>{film.genre}</span>
          </span>
          {caption === 'short' && film.short && (
            <span className="mt-3 block font-display text-lg italic leading-snug text-ivory/65">{film.short}</span>
          )}
        </span>
      )}
    </button>
  )
}
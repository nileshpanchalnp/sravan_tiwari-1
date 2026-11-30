import { useEffect, useRef } from 'react'
import type { Film } from '../data/films'
import { TitleCard } from './PosterCard'

interface Props { film: Film | null; onClose: () => void }

/** Native <dialog>: focus trap, Esc to close and inert background come for free. */
export default function FilmDialog({ film, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (film && !d.open) {
      d.showModal()
      document.body.style.overflow = 'hidden'
    } else if (!film && d.open) {
      d.close()
    }
  }, [film])

  const handleClose = () => {
    document.body.style.overflow = ''
    onClose()
  }

  return (
    <dialog
      ref={ref}
      className="film-dialog"
      data-lenis-prevent
      aria-labelledby="film-dialog-title"
      onClose={handleClose}
      onClick={(e) => { if (e.target === ref.current) ref.current?.close() }}
    >
      {film && (
        <div className="relative grid gap-8 p-6 sm:p-8 md:grid-cols-[minmax(0,320px)_1fr] md:gap-12 md:p-12">
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center text-ivory/70 transition-colors hover:text-gold"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>

          <div className="mx-auto w-full max-w-[320px] md:mx-0">
            <div className="aspect-[3/4] overflow-hidden bg-[#101010] ring-1 ring-gold/25">
              {film.poster ? (
                <img src={film.poster} alt={`${film.title} poster`} className="h-full w-full object-contain" />
              ) : (
                <TitleCard film={film} />
              )}
            </div>
          </div>

          <div className="min-w-0 pt-2">
            <p className="font-sans text-sm text-gold">
              {film.year} · {film.kind === 'feature' ? 'Feature film' : 'Television series'}
            </p>
            <h3 id="film-dialog-title" className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] leading-[1.05] text-ivory">
              {film.title}
            </h3>
            <p className="mt-2 font-display text-xl italic text-ivory/70">
              {film.genre}
              {film.network ? ` — ${film.network}` : ''}
            </p>

            <p className="mt-6 max-w-[58ch] font-display text-[1.3rem] leading-[1.55] text-ivory/90">{film.synopsis}</p>

            {film.note && (
              <p className="mt-5 max-w-[58ch] border-l border-gold/60 pl-4 font-sans text-sm leading-6 text-gold-light">{film.note}</p>
            )}

            <dl className="mt-8 grid gap-5 border-t border-gold/20 pt-6 font-sans text-sm sm:grid-cols-2">
              <div>
                <dt className="text-ash">Credits</dt>
                <dd className="mt-1 text-ivory">{film.credits}</dd>
              </div>
              {film.starring && (
                <div>
                  <dt className="text-ash">Starring</dt>
                  <dd className="mt-1 text-ivory">{film.starring}</dd>
                </div>
              )}
            </dl>

            {film.links && (
              <div className="mt-8 flex flex-wrap gap-3">
                {film.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center border border-[#D9AE55] px-6 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#E3B95F] transition-colors hover:bg-[#D9AE55] hover:text-ink"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  )
}
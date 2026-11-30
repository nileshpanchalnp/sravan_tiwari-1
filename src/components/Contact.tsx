import { useState, type FormEvent } from 'react'
import { contact, profiles } from '../data/content'
import { WikiGlobe } from './KnownFor'
import ProfileLink from './ProfileLink'
import SectionHeading from './SectionHeading'

const field =
  'mt-2 w-full border border-ivory/20 bg-transparent px-4 py-3 font-sans text-base text-ivory placeholder:text-ash/70 transition-colors focus:border-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-gold'

export default function Contact() {
  const [sent, setSent] = useState(false)

  // No backend: the form opens the visitor's e-mail app with the message filled in.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const subject = `${d.get('topic')} — message from ${d.get('name')}`
    const body = `${d.get('message')}\n\n— ${d.get('name')}\n${d.get('email')}`
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative border-t border-gold/15 bg-ink py-24 lg:py-32">
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-10">
        <SectionHeading id="contact-title" title="Contact">
          For collaborations, screenings, press and festival inquiries.
        </SectionHeading>

        <div className="grid gap-16 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-24">
          <div>
            <p className="font-sans text-sm text-ash">Write directly</p>
            <a href={`mailto:${contact.email}`} className="mt-2 inline-block break-all font-display text-2xl text-ivory underline decoration-gold/50 underline-offset-[6px] transition-colors hover:text-gold-light">
              {contact.email}
            </a>

            <p className="mt-12 font-sans text-sm text-ash">Profiles</p>
            <ul className="mt-4 space-y-5">
              <li>
                <ProfileLink href={profiles.wikipedia.href} className="group flex items-center gap-4">
                  <WikiGlobe className="h-12 w-12" />
                  <span>
                    <span className="block font-display text-2xl text-ivory transition-colors group-hover:text-gold-light">Wikipedia</span>
                    <span className="block font-sans text-sm text-gold">{profiles.wikipedia.sub}</span>
                  </span>
                </ProfileLink>
              </li>
              <li>
                <ProfileLink href={profiles.imdb.href} className="group flex items-center gap-4">
                  <span className="rounded-md bg-gradient-to-b from-[#F3CE6A] to-[#C99A2E] px-3 py-2 font-sans text-xl font-black leading-none tracking-tighter text-ink">IMDb</span>
                  <span>
                    <span className="block font-display text-2xl text-ivory transition-colors group-hover:text-gold-light">IMDb</span>
                    <span className="block font-sans text-sm text-gold">{profiles.imdb.sub}</span>
                  </span>
                </ProfileLink>
              </li>
            </ul>
          </div>

          <form onSubmit={onSubmit} className="grid gap-6 sm:grid-cols-2" noValidate={false}>
            <label className="block font-sans text-sm text-ivory/80">
              Name
              <input name="name" required autoComplete="name" className={field} />
            </label>
            <label className="block font-sans text-sm text-ivory/80">
              Email
              <input name="email" type="email" required autoComplete="email" className={field} />
            </label>
            <label className="block font-sans text-sm text-ivory/80 sm:col-span-2">
              Topic
              <span className="relative block">
                <select name="topic" className={`${field} appearance-none bg-ink pr-10`}>
                  {contact.topics.map((t) => (
                    <option key={t} value={t} className="bg-ink">{t}</option>
                  ))}
                </select>
                <svg viewBox="0 0 24 24" aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 mt-1 h-4 w-4 -translate-y-1/2 text-gold" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </label>
            <label className="block font-sans text-sm text-ivory/80 sm:col-span-2">
              Message
              <textarea name="message" required rows={6} className={`${field} resize-y`} />
            </label>
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="inline-flex h-12 items-center border border-[#D9AE55] bg-[#D9AE55] px-10 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-ink transition-colors hover:bg-transparent hover:text-[#E3B95F]"
              >
                Send message
              </button>
              <p role="status" className="mt-4 font-sans text-sm text-ash">
                {sent
                  ? `Your email app should open with the message ready. If it doesn’t, write to ${contact.email}.`
                  : 'This opens your email app with the message filled in.'}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

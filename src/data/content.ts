// All copy comes from "Shravan Tiwari — Final Website Content (shravantiwari.com)".
// Items marked TODO are links the doc does not supply — replace before launch.

import { films } from './films'

export interface NavItem { label: string; href: string }

export interface KnownForItem {
  title: string
  lines: string[]
  tone: 'gold' | 'silver' | 'goldFlat'
}

export const brand = { name: 'Shravan Tiwari', monogram: 'ST' }

export const nav: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Films', href: '#films' },
]

export const hero = {
  eyebrow: 'Indian-American Filmmaker',
  nameLines: ['Shravan', 'Tiwari'],
  roles: ['Writer', 'Director', 'Editor'],
  tagline:
    'An Indian-American filmmaker making dark, atmospheric horror, thrillers, and crime noir for global cinema and streaming.',
  primaryCta: { label: 'Watch Reel', href: '#' }, // TODO: reel URL not provided
  secondaryCta: { label: 'Explore Films', href: '#films' },
  portrait: '/images/shravan-tiwari-lit.webp', // cut out + relit: key light upper-left, rim light, warm sepia grade
  portraitAlt: 'Portrait of filmmaker Shravan Tiwari',
}

// TODO: replace text wordmarks with official title-logo images when available.
export const knownFor: KnownForItem[] = [
  { title: 'Holy Father', lines: ['Holy', 'Father'], tone: 'gold' },
  { title: 'Holy Ghost', lines: ['Holy', 'Ghost'], tone: 'silver' },
  { title: 'Murshid', lines: ['Murshid'], tone: 'goldFlat' },
  { title: 'Aazam', lines: ['Aazam'], tone: 'silver' },
]

export const award = {
  label: 'Award Winner',
  title: 'Best Director',
  festival: 'Toronto Alternative Film Festival',
}

export const profiles = {
  wikipedia: { label: 'Wikipedia', sub: 'Featured Profile', href: '#' }, // TODO: Wikipedia URL not provided
  imdb: { label: 'IMDb', sub: 'Film Credits & Profile', href: '#' }, // TODO: IMDb URL not provided
}

// ───────────────────────── About (verbatim from the content doc) ─────────────────────────
export const about = {
  title: 'About Shravan Tiwari',
  roles: 'Writer · Director · Editor',
  lead:
    'Shravan Tiwari is an Indian-American filmmaker working exclusively across two genres: horror and gangster cinema. Drawing inspiration from classic suspense architects like Alfred Hitchcock and modern masters like David Fincher, he writes, directs, and edits his projects with a meticulous, atmosphere-first approach—grounding every frame in psychological tension, moral ambiguity, and raw realism.',
  sections: [
    {
      title: 'The Craft',
      body: 'Whether building dread in a quiet Georgia town or navigating the power struggles of the criminal underworld, Tiwari favors restrained, on-location storytelling over spectacle—maintaining hands-on creative control from script to final cut, including serving as cinematographer on several of his Hollywood features. Alongside his film and series work, he has also published books adapted from the screenplays of his films.',
    },
    {
      title: 'From Crime Noir to American Indie Horror',
      body: 'Tiwari made his feature debut with The Advocate (2013) and The Last Don (2014), before breaking through with the supernatural thriller 706 (2019, starring Divya Dutta and Atul Kulkarni, streamed on Netflix). He went on to direct acclaimed crime series Kamathipura / The Tattoo Murders (2021, Disney+ Hotstar / Amazon Prime Video), the theatrical gangster drama Aazam (2023, starring Jimmy Shergill), and the ZEE5 Original series Murshid (2024, starring Kay Kay Menon).',
    },
    {
      title: 'US / Hollywood Slate',
      body: 'Expanding into American independent cinema with Georgia-based SRHP Films, Tiwari wrote, directed, and edited Holy Ghost (2025, released across 39 countries), followed by Holy Father (2026, starring Oscar nominee Eric Roberts), which won Best Director at the Toronto Alternative Film Festival alongside multiple international awards. His latest features include Grace (2026) and Sundown Town (2027, featuring Michael Paré).',
    },
  ],
}

// At-a-glance facts beside the portrait — each one restates wording from the About copy above.
export const aboutFacts = [
  { label: 'Genres', value: 'Horror & gangster cinema' },
  { label: 'Influences', value: 'Alfred Hitchcock · David Fincher' },
  { label: 'Approach', value: 'Atmosphere-first, on-location' },
  { label: 'Production', value: 'SRHP Films · Georgia' },
]

export const footer = { copyright: '© 2026 Shravan Tiwari. All rights reserved.' }

// ───────────────────────── Contact (used by components/Contact.tsx) ─────────────────────────
export interface ContactInfo {
  email: string
  topics: string[]
}

export const contact: ContactInfo = {
  email: 'contact@shravantiwari.com', // TODO: the doc does not supply an e-mail address — replace before launch
  topics: ['Collaboration', 'Screening', 'Press', 'Festival inquiry'],
}

// ───────────────────────── Press & recognition (used by components/Press.tsx) ─────────────────────────
export interface PressStat { value: string; label: string }
export interface WhereToWatchItem { film: string; where: string }

// Every figure restates a fact already in the About / Films copy.
export const pressStats: PressStat[] = [
  { value: '39', label: 'Countries — Holy Ghost release' },
  { value: '10M+', label: 'YouTube views — Aazam' },
  { value: String(films.filter((f) => f.kind === 'feature').length), label: 'Feature films' },
  { value: String(films.filter((f) => f.kind === 'series').length), label: 'Series' },
]

export const whereToWatch: WhereToWatchItem[] = [
  { film: 'Holy Ghost', where: 'Amazon Prime Video · Tubi · Apple TV' },
  { film: '706', where: 'Netflix' },
  { film: 'Murshid', where: 'ZEE5' },
  { film: 'Kamathipura / The Tattoo Murders', where: 'Disney+ Hotstar · Amazon Prime Video' },
]

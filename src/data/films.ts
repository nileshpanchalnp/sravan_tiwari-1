// All copy is taken from "Shravan Tiwari — Final Website Content (shravantiwari.com)".

export interface FilmLink { label: string; href: string }

export interface Film {
  id: string
  title: string
  year: number
  kind: 'feature' | 'series'
  genre: string
  /** Platform / network shown next to a series title */
  network?: string
  credits: string
  starring?: string
  synopsis: string
  /** Awards / release facts worth surfacing */
  note?: string
  links?: FilmLink[]
  /** Poster in /public/images/posters. When missing, a designed title card is shown. */
  poster?: string
  /** Short line used on the Home “Selected Works” wall (from the Home page copy) */
  short?: string
  badge?: string
}

// Order follows the Films page of the content doc.
export const films: Film[] = [
  {
    id: 'sundown-town', title: 'Sundown Town', year: 2027, kind: 'feature', genre: 'Thriller',
    credits: 'Director', starring: 'Michael Paré',
    synopsis: 'Shot on location in the United States and showcased at Cannes 2026; slated for release in 2027.',
    short: 'Featuring Michael Paré. Shot on location in the United States; showcased at Cannes 2026.',
    badge: 'Coming 2027',
    poster: '/images/posters/sundown-town.jpeg',
  },
  {
    id: 'grace', title: 'Grace', year: 2026, kind: 'feature', genre: 'Supernatural Thriller',
    credits: 'Writer · Director · Editor · Cinematographer', starring: 'Jason Pierce (as Hank)',
    synopsis: 'An intimate supernatural thriller bringing together a family and a priest whose beliefs are put to the test—exploring human emotion, family tension, and spiritual uncertainty. Production complete.',
    short: 'An intimate story of faith, fear, and family under extreme pressure. Production complete.',
    badge: 'Production complete',
  },
  {
    id: 'holy-father', title: 'Holy Father', year: 2026, kind: 'feature', genre: 'Supernatural Crime Thriller',
    credits: 'Writer · Director · Editor', starring: 'Eric Roberts, Mary Lirette, Robert Gunton',
    synopsis: 'Battle-tested exorcist Father Isaac Wales investigates a string of disturbing, violent crimes where spiritual evil and criminal mystery collide.',
    note: 'Winner of Best Director at the Toronto Alternative Film Festival alongside multiple international awards.',
    short: 'Starring Eric Roberts. Winner of Best Director at the Toronto Alternative Film Festival.',
    links: [
      { label: 'Official Site', href: 'https://holyfathermovie.com/' },
      { label: 'Watch Trailer', href: 'https://www.youtube.com/watch?v=qZQBUop20QA' },
    ],
    poster: '/images/posters/holy-father.webp', badge: 'Best Director',
  },
  {
    id: 'holy-ghost', title: 'Holy Ghost', year: 2025, kind: 'feature', genre: 'Supernatural Mystery',
    credits: 'Writer · Director · Editor', starring: 'Jenn Osborne, Cleve Langdale, Maya Adler',
    synopsis: 'Set in a quiet US town, a young girl rescued from a kidnapper’s remote farm insists she was saved by a police officer who died a year earlier—pulling Detective Madison Wells into a dark mystery blurring real-world crime and the supernatural.',
    note: 'Released across 39 countries; now streaming on Amazon Prime Video, Tubi, and Apple TV.',
    short: 'Released in 39 countries; now streaming on Amazon Prime Video, Tubi, and Apple TV.',
    links: [{ label: 'Watch Trailer', href: 'https://www.youtube.com/watch?v=7Fv7jBCgGXU' }],
    poster: '/images/posters/holy-ghost.webp',
  },
  {
    id: 'cocaine', title: 'Cocaine', year: 2024, kind: 'feature', genre: 'Crime Thriller',
    credits: 'Writer · Director · Editor',
    synopsis: 'Set against the perilous backdrop of Mumbai, a crime thriller delving into the murky intersection of law enforcement, politics, and a powerful drug cartel.',
    links: [{ label: 'Watch Trailer', href: 'https://youtu.be/ApOjRqnDR3g?si=H008jAAiMvC2wxGG' }],
    poster: '/images/posters/cocaine.webp',
  },
  {
    id: 'two-zero-one-four', title: 'Two Zero One Four', year: 2024, kind: 'feature', genre: 'Spy / Action Thriller',
    credits: 'Writer · Director · Editor', starring: 'Jackie Shroff, Akshay Oberoi',
    synopsis: 'Former army and intelligence officer Captain Khanna interrogates a captured terrorist, uncovering a wider conspiracy involving Indian and foreign secret agents.',
    poster: '/images/posters/two-zero-one-four.webp',
  },
  {
    id: 'aazam', title: 'Aazam', year: 2023, kind: 'feature', genre: 'Crime / Gangster Thriller',
    credits: 'Writer · Director · Editor', starring: 'Jimmy Shergill, Abhimanyu Singh, Indraneil Sengupta',
    synopsis: 'A gritty crime thriller centered on the high-stakes succession battles within Mumbai’s underworld.',
    note: 'Over 10 million views on YouTube.',
    poster: '/images/posters/aazam.webp',
  },
  {
    id: '706', title: '706', year: 2019, kind: 'feature', genre: 'Supernatural Crime Thriller',
    credits: 'Writer · Director · Editor', starring: 'Divya Dutta, Atul Kulkarni, Mohan Agashe',
    synopsis: 'Shot on location in Mumbai, Ahmedabad, and Varanasi, following psychiatrist Dr. Suman Asthana and an investigating officer after her husband vanishes.',
    note: 'Streamed on Netflix.',
    links: [{ label: 'Watch Trailer', href: 'https://youtu.be/Iz7cNvFY3w0?si=ib_IgTwqN2ETnlpm' }],
    poster: '/images/posters/706.webp',
  },
  {
    id: 'the-last-don', title: 'The Last Don', year: 2014, kind: 'feature', genre: 'Crime Thriller',
    credits: 'Writer · Director · Editor',
    synopsis: 'A theatrical crime thriller inspired by real-life gangsters, exploring the gritty underworld.',
    poster: '/images/posters/the-last-don.webp',
  },
  {
    id: 'the-advocate', title: 'The Advocate', year: 2013, kind: 'feature', genre: 'Supernatural Thriller',
    credits: 'Writer · Director · Editor',
    synopsis: 'A feature-length supernatural thriller exploring the ancient black-magic practice of Karn-Pisachi, a method used to read minds.',
    poster: '/images/posters/the-advocate.webp',
  },
  {
    id: 'murshid', title: 'Murshid', year: 2024, kind: 'series', genre: 'Crime Thriller Series', network: 'ZEE5 Original',
    credits: 'Director', starring: 'Kay Kay Menon, Tanuj Virwani',
    synopsis: 'Murshid Pathan is forced to return to his criminal roots when his family is threatened, in a raw, critically acclaimed gangster drama.',
    short: 'Starring Kay Kay Menon.',
    links: [{ label: 'Watch Trailer', href: 'https://www.youtube.com/watch?v=Gc44u7ePbfg' }],
    poster: '/images/posters/murshid.webp',
  },
  {
    id: 'kamathipura', title: 'Kamathipura / The Tattoo Murders', year: 2021, kind: 'series',
    genre: 'Mystery Crime Thriller Series', network: 'Disney+ Hotstar / Amazon Prime Video',
    credits: 'Director', starring: 'Meera Chopra, Kulbhushan Kharbanda, Tanuj Virwani',
    synopsis: 'A seven-episode mystery crime thriller revolving around a dark investigation and the mysterious use of LSD.',
    short: 'Starring Meera Chopra, Kulbhushan Kharbanda, and Tanuj Virwani.',
    poster: '/images/posters/kamathipura.webp',
  },
]

export const byId = (id: string) => films.find((f) => f.id === id)!

// Home → Selected Works (same picks and order as the Home page of the doc)
export const selectedFeatures = ['holy-father', 'grace', 'sundown-town', 'holy-ghost'].map(byId)
export const selectedSeries = ['murshid', 'kamathipura'].map(byId)
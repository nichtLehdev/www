/**
 * The four chapters of the home page. Each has a photograph that fills the
 * opening screen while the chapter is selected.
 *
 * Only bike photos exist so far, so three chapters borrow one. To give a
 * chapter its own picture, put it in public/ and change `photo` here.
 */
export const CHAPTERS = [
  {
    id: 'software',
    label: 'Software',
    blurb: 'Projects and career',
    photo: {
      src: '/biking/endurace.jpg',
      alt: 'Canyon Endurace CF 7 parked at the roadside',
      position: '50% 58%',
    },
  },
  {
    id: 'trumpet',
    label: 'Trumpet',
    blurb: 'Ensembles and gear, soon',
    photo: {
      src: '/biking/tarmac.jpg',
      alt: 'Sun setting over a field',
      position: '30% 0%',
      // A close crop of the sky, so it does not read as the Biking photo.
      zoom: 2.4,
    },
  },
  {
    id: 'biking',
    label: 'Biking',
    blurb: 'Road and mountain',
    photo: {
      src: '/biking/tarmac.jpg',
      alt: 'S-Works Tarmac SL8 parked at the roadside',
      position: '42% 45%',
    },
  },
  {
    id: 'photography',
    label: 'Photography',
    blurb: 'Monthly photo challenge',
    photo: {
      src: '/biking/cube.jpg',
      alt: 'Cube Attention SL in front of snowy mountains',
      position: '45% 50%',
    },
  },
] as const

export type ChapterId = (typeof CHAPTERS)[number]['id']

export const LEGAL_LINKS = [
  { href: '/kontakt', label: 'Kontakt' },
  { href: '/impressum', label: 'Impressum' },
  { href: '/datenschutz', label: 'Datenschutz' },
]

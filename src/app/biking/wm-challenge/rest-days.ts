import type { RestDay } from './types'

// Catch-up rides on days without a new target.
export const restDays: RestDay[] = [
  {
    number: 1,
    date: 'Jul 9',
    afterSpieltag: 27,
    strava: [
      { title: 'WM Challenge Rest-Day 1', km: 48.3, elevation: 378, kcal: 1376, prs: 49, url: 'https://www.strava.com/activities/19245971238' },
    ],
    note: 'Naja zumindest die WM macht Pause. Heute mal Kilometer nachholen',
  },
  {
    number: 2,
    date: 'Jul 18',
    afterSpieltag: 32,
    strava: [
      { title: 'About Time', km: 25.3, elevation: 209, kcal: 725, prs: 15, url: 'https://www.strava.com/activities/19367178387' },
    ],
  },
]

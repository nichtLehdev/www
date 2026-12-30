import type { Spieltag } from '../types'

export const spieltag29: Spieltag = {
  id: 29,
  date: 'Jul 11',
  basedOn: 'July 10 results',
  type: 'walk',
  isWalkConversion: true,
  target: 2.1,
  covered: 2.1,
  status: 'done',
  matches: [
    { homeTeam: 'Spain', homeFlag: '🇪🇸', awayTeam: 'Belgium', awayFlag: '🇧🇪', homeScore: 2, awayScore: 1 },
  ],
  strava: [
    { title: 'WM Challenge Gameday 29', km: 2.1, elevation: 8, kcal: 97, prs: 0, url: 'https://www.strava.com/activities/19273604915' },
  ],
  note: 'Spain knock out Belgium.',
}

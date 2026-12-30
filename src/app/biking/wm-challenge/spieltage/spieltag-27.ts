import type { Spieltag } from '../types'

export const spieltag27: Spieltag = {
  id: 27,
  date: 'Jul 8',
  basedOn: 'July 7 results',
  type: 'bike',
  isWalkConversion: false,
  target: 32,
  covered: 32,
  status: 'done',
  matches: [
    { homeTeam: 'Argentina', homeFlag: '🇦🇷', awayTeam: 'Egypt', awayFlag: '🇪🇬', homeScore: 3, awayScore: 2 },
    { homeTeam: 'Switzerland', homeFlag: '🇨🇭', awayTeam: 'Colombia', awayFlag: '🇨🇴', homeScore: 0, awayScore: 0 },
  ],
  strava: [
    { title: 'WM Challenge Gameday 27', km: 32, elevation: 197, kcal: 823, prs: 10, url: 'https://www.strava.com/activities/19232977786' },
  ],
  note: 'Intervalle… lieben wir',
}

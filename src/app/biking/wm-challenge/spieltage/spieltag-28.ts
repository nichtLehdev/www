import type { Spieltag } from '../types'

export const spieltag28: Spieltag = {
  id: 28,
  date: 'Jul 10',
  basedOn: 'July 9 results',
  type: 'bike',
  isWalkConversion: false,
  target: 20,
  covered: 20,
  status: 'done',
  matches: [
    { homeTeam: 'France', homeFlag: '🇫🇷', awayTeam: 'Morocco', awayFlag: '🇲🇦', homeScore: 2, awayScore: 0 },
  ],
  strava: [
    { title: 'WM Challenge Gameday 28', km: 20, elevation: 128, kcal: 537, prs: 12, url: 'https://www.strava.com/activities/19259447854' },
  ],
  note: 'The first quarter-final goes to France.',
}

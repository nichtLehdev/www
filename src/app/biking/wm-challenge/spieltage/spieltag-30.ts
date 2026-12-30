import type { Spieltag } from '../types'

export const spieltag30: Spieltag = {
  id: 30,
  date: 'Jul 12',
  basedOn: 'July 11 results',
  type: 'walk',
  isWalkConversion: true,
  target: 4.3,
  covered: 4.3,
  status: 'done',
  matches: [
    { homeTeam: 'Norway', homeFlag: '🇳🇴', awayTeam: 'England', awayFlag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', homeScore: 1, awayScore: 2 },
    { homeTeam: 'Argentina', homeFlag: '🇦🇷', awayTeam: 'Switzerland', awayFlag: '🇨🇭', homeScore: 3, awayScore: 1 },
  ],
  strava: [
    { title: 'WM Challenge Gameday 30', km: 4.3, kcal: 267, prs: 0, url: 'https://www.strava.com/activities/19287410774' },
  ],
  note: 'Irgendwo in den 14km heute waren die 4,3 bestimmt mit dabei',
}

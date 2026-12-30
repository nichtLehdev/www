import type { Spieltag } from '../types'

export const spieltag32: Spieltag = {
  id: 32,
  date: 'Jul 16',
  basedOn: 'July 15 results',
  type: 'bike',
  isWalkConversion: false,
  target: 12,
  covered: 0,
  status: 'banked',
  matches: [
    { homeTeam: 'England', homeFlag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', awayTeam: 'Argentina', awayFlag: '🇦🇷', homeScore: 1, awayScore: 2 },
  ],
  strava: [
  ],
  note: 'Argentina reach the final.',
}

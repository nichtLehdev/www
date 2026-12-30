import type { Spieltag } from '../types'

export const spieltag33: Spieltag = {
  id: 33,
  date: 'Jul 19',
  basedOn: 'July 18 results',
  type: 'bike',
  isWalkConversion: false,
  target: 46,
  covered: 18.6,
  status: 'partial',
  matches: [
    { homeTeam: 'France', homeFlag: '🇫🇷', awayTeam: 'England', awayFlag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', homeScore: 4, awayScore: 6 },
  ],
  strava: [
    { title: 'for the mood', km: 18.6, elevation: 131, kcal: 561, prs: 13, url: 'https://www.strava.com/activities/19380204005' },
  ],
  note: 'Ten goals in the third-place match. England win it 6-4.',
}

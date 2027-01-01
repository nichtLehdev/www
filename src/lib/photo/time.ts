// All deadlines are entered and shown in Europe/Berlin and stored as instants.
export const ZONE = 'Europe/Berlin'

const parts = new Intl.DateTimeFormat('en-GB', {
  timeZone: ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

/** The instant as a Berlin wall-clock value for a datetime-local input. */
export function toBerlinInput(date: Date) {
  const p = Object.fromEntries(parts.formatToParts(date).map((x) => [x.type, x.value]))
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`
}

/** Reads "YYYY-MM-DDTHH:mm" as Berlin time. Returns null if it is not a date. */
export function fromBerlinInput(value: string) {
  const asUtc = Date.parse(`${value}:00Z`)
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value) || Number.isNaN(asUtc)) return null
  const offset = (at: number) => Date.parse(`${toBerlinInput(new Date(at))}:00Z`) - at
  // Two passes, so times next to a daylight saving change get the right offset.
  const guess = asUtc - offset(asUtc)
  return new Date(asUtc - offset(guess))
}

export const formatDeadline = (date: Date) =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone: ZONE,
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)

export const formatDay = (date: Date) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: ZONE, day: 'numeric', month: 'long' }).format(date)

export const monthName = (month: string) =>
  new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(`${month}-01T00:00:00Z`),
  )

export const nextMonth = (month: string) => {
  const [y, m] = month.split('-').map(Number)
  return new Date(Date.UTC(y, m, 1)).toISOString().slice(0, 7)
}

/** Submit from the 1st to the end of the 25th, vote until the month is over. */
export const defaultDeadlines = (month: string) => ({
  submitOpens: fromBerlinInput(`${month}-01T00:00`)!,
  submitCloses: fromBerlinInput(`${month}-26T00:00`)!,
  voteCloses: fromBerlinInput(`${nextMonth(month)}-01T00:00`)!,
})

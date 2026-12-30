/** Sorts by points. Equal points share a place, and the next place is skipped. */
export function rank<T extends { points: number; name: string }>(rows: T[]) {
  const sorted = [...rows].sort((a, b) => b.points - a.points || a.name.localeCompare(b.name))
  return sorted.map((row) => ({
    ...row,
    place: sorted.findIndex((other) => other.points === row.points) + 1,
  }))
}

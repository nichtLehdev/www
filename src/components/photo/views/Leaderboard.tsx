import Shell from '../Shell'

type Row = { userId: string; place: number; name: string; points: number; wins: number; months: number }

export default function Leaderboard({ member, rows }: { member: { name: string; role?: string | null }; rows: Row[] }) {
  return (
    <Shell title="Leaderboard" subtitle="all time" current="leaderboard" member={member}>
      {rows.length === 0 ? (
        <p className="text-soft">No month has finished yet.</p>
      ) : (
        <table className="w-full max-w-4xl text-left">
          <thead className="text-sm text-soft">
            <tr>
              <th className="w-12 pb-3 font-normal md:w-24">Place</th>
              <th className="pb-3 font-normal">Name</th>
              <th className="pb-3 pl-2 text-right font-normal">Points</th>
              <th className="pb-3 pl-2 text-right font-normal">Wins</th>
              <th className="pb-3 pl-2 text-right font-normal">Months</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line border-y border-line">
            {rows.map((row) => (
              <tr key={row.userId}>
                <td className="py-4 text-xl font-semibold md:text-3xl">{row.place}.</td>
                <td className="break-all py-4 text-lg md:text-2xl">{row.name}</td>
                <td className="py-4 pl-2 text-right text-lg font-semibold md:text-2xl">{row.points}</td>
                <td className="py-4 pl-2 text-right text-soft">{row.wins}</td>
                <td className="py-4 pl-2 text-right text-soft">{row.months}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Shell>
  )
}

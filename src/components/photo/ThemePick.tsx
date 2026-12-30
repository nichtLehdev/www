import { saveTheme } from '@/app/photo-challenge/actions'
import { monthName } from '@/lib/photo/time'
import ThemeInput from './ThemeInput'
import { button, muted } from './styles'

export default function ThemePick({ month, theme, used }: { month: string; theme: string; used: string[] }) {
  return (
    <section className="space-y-3 rounded-xl border border-amber-400/60 p-5">
      <h2 className="text-xl font-semibold text-slate-900 dark:text-white">You won. Pick a theme</h2>
      <p className={muted}>
        Choose the theme for {monthName(month)}. You can change it until that month starts.
      </p>
      <form action={saveTheme} className="space-y-3">
        <input type="hidden" name="month" value={month} />
        <ThemeInput key={theme} initial={theme} used={used} />
        <button type="submit" className={button}>
          Save theme
        </button>
      </form>
    </section>
  )
}

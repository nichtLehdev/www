'use client'

import { useState } from 'react'
import { THEME_SUGGESTIONS } from '@/lib/photo/themes'
import { input, muted, secondaryButton } from './styles'

/** A theme field with ideas to tap. `used` themes are not suggested again. */
export default function ThemeInput({ initial, used }: { initial: string; used: string[] }) {
  const [theme, setTheme] = useState(initial)

  return (
    <div className="space-y-2">
      <label className="block text-sm">
        <span className={muted}>Theme</span>
        <input
          name="theme"
          required
          maxLength={100}
          value={theme}
          onChange={(event) => setTheme(event.target.value)}
          className={input}
        />
      </label>
      <details>
        <summary className={`cursor-pointer text-sm ${muted}`}>Suggestions</summary>
        <div className="mt-2 flex flex-wrap gap-2">
          {THEME_SUGGESTIONS.filter((s) => !used.includes(s)).map((suggestion) => (
            <button key={suggestion} type="button" onClick={() => setTheme(suggestion)} className={secondaryButton}>
              {suggestion}
            </button>
          ))}
        </div>
      </details>
    </div>
  )
}

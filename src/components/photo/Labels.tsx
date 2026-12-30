import { muted } from './styles'

export default function Labels({ takenOnPhone = false, edited = false }) {
  return (
    <>
      <label className={`flex items-center gap-2 text-sm ${muted}`}>
        <input type="checkbox" name="takenOnPhone" defaultChecked={takenOnPhone} /> Taken on a phone
      </label>
      <label className={`flex items-center gap-2 text-sm ${muted}`}>
        <input type="checkbox" name="edited" defaultChecked={edited} /> Edited
      </label>
    </>
  )
}

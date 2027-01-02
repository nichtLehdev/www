import PhaseRule from '../PhaseRule'

// The usual dates. An admin can move them for a single month.
const STEPS = [
  { name: 'Submit', detail: 'One photo, from the 1st to the 25th.' },
  { name: 'Vote', detail: 'Your top three, until the month ends.' },
  { name: 'Results', detail: 'The winner picks a later theme.' },
]

export default function HowItWorks() {
  return <PhaseRule steps={STEPS} />
}
